import * as FileSystem from 'expo-file-system'
import { StorageAccessFramework } from 'expo-file-system'
import { Platform } from 'react-native'

const generateCSVHeaders = () => {
  return ['Fecha', 'Producto', 'Cantidad', 'Precio Unitario', 'Subtotal', 'Total de la orden'].join(',')
}

const orderToCSVRows = (orderData, totalAmount) => {
  const currentDate = new Date().toLocaleDateString('es-ES')

  const rows = orderData.map((item, index) => {
    const subtotal = (item.price * item.quantity).toFixed(2)
    return [
      index === 0 ? `"${currentDate}"` : '""',
      `"${item.name}"`,
      item.quantity,
      item.price.toFixed(2),
      subtotal,
      index === 0 ? totalAmount.toFixed(2) : '""'
    ].join(',')
  })

  return rows
}

// ← Variable global para recordar la ubicación del archivo
let selectedDirectoryUri = null
let externalFileUri = null

const saveOrderToCSV = async (orderItems, total) => {
  try {
    console.log('=== INICIANDO GUARDADO CSV ===')
    
    // ← Crear archivo en directorio interno primero (backup)
    const folderName = 'DandelionOrders'
    const folderPath = FileSystem.documentDirectory + folderName + '/'
    
    const folderInfo = await FileSystem.getInfoAsync(folderPath)
    if (!folderInfo.exists) {
      await FileSystem.makeDirectoryAsync(folderPath, { intermediates: true })
      console.log('✅ Carpeta interna creada')
    }

    const fileName = 'ordenes_dandelion.csv'
    const internalFilePath = folderPath + fileName

    // ← Leer contenido existente del archivo interno
    const fileInfo = await FileSystem.getInfoAsync(internalFilePath)
    let csvContent = ''

    if (!fileInfo.exists) {
      csvContent = generateCSVHeaders() + '\n'
      console.log('✅ Creando nuevo archivo con headers')
    } else {
      csvContent = await FileSystem.readAsStringAsync(internalFilePath)
      console.log('✅ Archivo interno existente leído')
    }

    // ← Agregar nueva orden
    const newOrderRows = orderToCSVRows(orderItems, total)
    const newContent = csvContent + newOrderRows.join('\n') + '\n'

    // ← Guardar en directorio interno (siempre)
    await FileSystem.writeAsStringAsync(internalFilePath, newContent, {
      encoding: FileSystem.EncodingType.UTF8
    })

    console.log('✅ Archivo guardado en directorio interno')

    // ← Para Android: manejar archivo externo
    if (Platform.OS === 'android') {
      try {
        // ← Si ya tenemos una ubicación externa, usarla
        if (externalFileUri) {
          console.log('Actualizando archivo externo existente:', externalFileUri)
          
          try {
            // ← Intentar escribir en el archivo externo existente
            await FileSystem.writeAsStringAsync(externalFileUri, newContent, {
              encoding: FileSystem.EncodingType.UTF8
            })
            
            console.log('✅ Archivo externo actualizado exitosamente')
          
            
            return true
            
          } catch (error) {
            console.log('Error al actualizar archivo externo:', error)
            // ← Si falla, preguntar por nueva ubicación
            externalFileUri = null
            selectedDirectoryUri = null
          }
        }
        
        // ← Si no hay ubicación externa o falló la actualización, pedir nueva
        if (!externalFileUri) {
          console.log('Solicitando nueva ubicación para guardar...')
          
          const permissions = await StorageAccessFramework.requestDirectoryPermissionsAsync()
          
          if (permissions.granted) {
            console.log('✅ Permisos concedidos para:', permissions.directoryUri)
            selectedDirectoryUri = permissions.directoryUri
            
            // ← Crear el archivo en la nueva ubicación
            const fileUri = await StorageAccessFramework.createFileAsync(
              selectedDirectoryUri,
              fileName,
              'text/csv'
            )
            
            externalFileUri = fileUri
            console.log('✅ Archivo externo creado en:', fileUri)
            
            // ← Escribir el contenido completo (historial + nueva orden)
            await FileSystem.writeAsStringAsync(externalFileUri, newContent, {
              encoding: FileSystem.EncodingType.UTF8
            })
            
            console.log('✅ Contenido escrito en archivo externo')
            
          }
        }

      } catch (error) {
        console.log('Error con StorageAccessFramework:', error)
      }
    }

    return true

  } catch (error) {
    console.log('❌ ERROR AL GUARDAR CSV:', error)
    
    return false
  }
}

export default saveOrderToCSV
