import { useEffect, useState } from 'react'
import { View, Text, ScrollView } from 'react-native'
import { Controller, useForm } from 'react-hook-form'
import { Stack, useLocalSearchParams, useRouter } from 'expo-router'
import * as ImagePicker from 'expo-image-picker'
import ImageSelected from '../components/ImageSelected'
import Screen from '../components/ScreenLayout'
import InputProduct from '../components/InputProduct'
import ActionButton from '../components/ActionButton'
import ModalAlert from '../components/ModalAlert'
import LoadIndicator from '../components/LoadIndicator'
import ModalAction from '../components/ModalAction'
import { AddImage, AlertIcon, DeleteProduct, DollarIcon, DoneIcon, EditProduct, ProductIcon } from '../components/Icons'
import { supabase } from '../lib/supabase.config'

export default function ProductDetail() {

  const { productId } = useLocalSearchParams()
  const [showModalAction, setShowModalAction] = useState(false)
  const [showModalAlert, setShowModalAlert] = useState(false)
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [newImageUrl, setNewImageUrl] = useState('')
  const [loadUpdate, setLoadUpdate] = useState(false)
  const [modalContent, setModalContent] = useState({
    title: '',
    message: '',
    type: 'success'
  })
  
  const router = useRouter();
  

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue
  } = useForm({
    defaultValues: {
      product: '',
      price: '',
      image: ''
    }
  })

  useEffect(() => {
    const getProductById = async () => {
      try {

        const {data, error} = await supabase
        .from('products')
        .select('name, price, image')
        .eq('id', productId)
        .single();

        if (error) {
          console.error('Error al recupera la info del producto: ', error);
        } else {
          setProduct({
            ...data,
            price: data.price ? data.price.toString() : ''
          })
          setValue('product', data.name || '');
          setValue('price', data.price ? data.price.toString() : '')
          setLoading(false)
        }
      } catch (error) {
        console.error('Error en recuperar info: ', error);
      }
    }

    getProductById()
  }, [productId, setValue])

  const handleSelectImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes:['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1
    })

    if(!result.canceled) {
      setNewImageUrl(result.assets[0].uri)
    }
  }

  const updateImage = async (uri, newProductData) => {

    try {
      const fileExt = uri.split('.').pop()
      const fileName = newProductData.product.toLowerCase()
      .replace(/\s+/g, '_')
      .replace(/[^a-zA-Z0-9_.-]/g, '')
      + '_' + Date.now() + '.' + fileExt;

      const formData = new FormData();
      formData.append('file', {
        uri: uri,
        type: `image/${fileExt}`,
        name: fileName
      })

      const {data, error} = await supabase
        .storage
        .from('dandelion-products')
        .update(fileName, formData, {
          cacheControl: '3600',
          upsert: true
        })

        if (error) {
          console.log('Error al subir la imagen: ', error); 
          return product.image
        } else {
          console.log(data);
        }

      const { data: publicUrl} = supabase
        .storage
        .from('dandelion-products')
        .getPublicUrl(fileName)

      console.log('Imagen subida: ', publicUrl);
      return publicUrl.publicUrl
    } catch (error) {
      console.log(error);
    }
  } 

  const updateProduct = async (newProductData) => {
    setLoadUpdate(true)
    setShowModalAction(!showModalAction)
    try {

      let newImagePublicUrl = product.image

      if (newImageUrl) {
        newImagePublicUrl = await updateImage(newImageUrl, newProductData)
      }
      const {data, error}  = await supabase
      .from('products')
      .update({
        name: newProductData.product,
        price: parseFloat(newProductData.price),
        image: newImagePublicUrl
      })
      .eq('id', productId).select()

      if (error) {
        console.log('No se actualizaron los datos: ', error );
      } else {
        setLoadUpdate(false)

        setModalContent({
          title: '¡Producto Actualizado!',
          message: 'El producto se ha actualizado con exito.',
          type: 'success'
        })

        setShowModalAlert(!showModalAlert)
        setTimeout(() => {
          router.back('/config_products')
        }, 2000);
      }
    } catch (error) {
      console.log(error);
    }
  }

  const deleteImage = async () => {

    try {
      const imagePath = product.image.split('/').pop();
      if (product.image === null) {
       return true
      }

      const { data, error } = await supabase
      .storage
      .from('dandelion-products')
      .remove([imagePath])

      if ( error ) {
        console.log('Error al eliminar la imagen: ', error);
      } else {
        console.log('Imagen eliminada');
      }
    } catch (error) {
      console.log('No se pudo eliminar');
    }
  }

  const deleteProduct = async () => {
    setLoadUpdate(true)
    setShowModalAction(!showModalAction)
    try {
      
      await deleteImage()

      const { error } = await supabase
      .from('products')
      .delete('*')
      .eq('id', productId)

      if ( error ) {
        console.log('Hubo un problema al eliminar', error);
      } else {
        setLoadUpdate(false)

        setModalContent({
          title: '¡Producto eliminado!',
          message: 'El producto se ha eliminado con exito.',
          type: 'success'
        })

        setShowModalAlert(!showModalAlert)

        setTimeout(() => {
          router.back('/config_products')
        }, 2000);

      }
    } catch (error) {
      console.log(error);
    }

  }

  const toogleModalUpdate = () => {
    toogleModalAction()
    
    setModalContent({
      title: '¿Actualizar producto?',
      message: 'Actualizara la informacion del producto',
      type: 'update'
    })

  }

    const toogleModalUpdateImage = () => {

    toogleModalAction();

    setModalContent({
      title: '¡PRODUCTO SIN IMAGEN!',
      message: 'No se selecciono imagen para este producto. ¿Desea continuar?',
      type: 'warning'
    })
  }

  const toogleModalDelete = () => {
    toogleModalAction()
    
    setModalContent({
      title: '¿Eliminar producto?',
      message: 'Esta accion no se puede deshacer',
      type: 'delete'
    })

  }

  const toogleModalAlert = () => {
    setShowModalAlert(!showModalAlert)
  }

    const toogleModalAction = () => {
    setShowModalAction(!showModalAction)
  }

  const onError = (errors) => {
    const firstError = Object.values(errors)[0]?.message;

    setModalContent({
      title: '¡DATOS FALTANTES!',
      message: firstError || 'Faltan datos',
      type: 'warning'
    })
    setShowModalAction(false)
    setShowModalAlert(!showModalAlert)
  }

  return (
    <Screen>
      <Stack.Screen
        options={{
          
        }}
      />
        { loading ? (
          <LoadIndicator color={'#224c7a'}/>
        ) : (
          <>
            <ScrollView showsVerticalScrollIndicator={false}>
              <Text className="font-bold text-2xl text-center py-6">Configuración de Productos</Text>
              <ImageSelected uri={newImageUrl || product.image}/>
              <View className="mt-6">
              <ActionButton 
                label={'Seleccionar imagen'} 
                bgColor={'dan-blue-600'} 
                primary={false}
                onPress={handleSelectImage}
              >
                <AddImage color={'#224c7a'} className="pr-2"/>
              </ActionButton>
              </View>
    
              <View className="pt-10">
                <Controller
                  control={control}
                  rules={{
                    required: 'El nombre del producto es requerido',
                    minLength: {
                      value: 3,
                      message: 'Minimo de 3 caracteres'
                    }
                  }}
    
                  render={({ field: {onChange, value}}) => (
                    <InputProduct 
                      label={' Nombre del producto'} 
                      inputMode={true} 
                      keyType={true}
                      value={value}
                      onChangeText={onChange}
                      error={errors.product?.message}
                    >
                      <ProductIcon color={"#224c7a"} size={25} className="pr-1"/>
                    </InputProduct>
                  )}
    
                  name='product'
                />
    
                <Controller
                  control={control}
                  rules={{
                    required: 'El precio es requerido',
                    min: {
                      value: 0,
                      message: 'El precio no puede ser negativo'
                    }
                  }}
    
                  render={({ field: {onChange, value} }) => (
                    <InputProduct 
                      label={' 00.00'} 
                      inputMode={false} 
                      keyType={false}
                      value={value}
                      onChangeText={onChange}
                      error={errors.price?.message}
                      >
                      <DollarIcon color={"#224c7a"} size={24} className="p-2"/>
                    </InputProduct>
                  )} 
    
                  name='price'
                />
              </View>
    
              <View className="flex-row justify-around items-center mt-6">
              <ActionButton 
                label={'Actualizar producto'} 
                bgColor={'dan-blue-600'} 
                primary={true}
                onPress={!product.image && !newImageUrl ? toogleModalUpdateImage : toogleModalUpdate}
              >
                <EditProduct color={'white'} className="pr-2"/>
              </ActionButton>
              <ActionButton
                label={'Eliminar'} 
                bgColor={'dan-red-600'} 
                primary={false}
                onPress={toogleModalDelete}
              >
                <DeleteProduct color={'#A82D1D'} className="pr-2"/>
              </ActionButton>
              </View>
    
               { loadUpdate && <LoadIndicator color={'#224c7a'} />} 
    
            </ScrollView>

            <ModalAction
              effect={showModalAction}
              title={modalContent.title}
              label={modalContent.message}
              labelPrimaryButton={'Cancelar'}
              labelSecondaryButton={modalContent.type === 'delete' ? 'Eliminar' : 'Actualizar'}
              primaryAction={toogleModalAction}
              secondaryAction={modalContent.type === 'delete' ? deleteProduct : handleSubmit(updateProduct, onError)}
            />
            
             <ModalAlert
              effect={showModalAlert}
              title={modalContent.title}
              label={modalContent.message}
              labelButton={modalContent.type === 'success' ? 'Redirigiendo...' : '¡OK!'}
              onPress={toogleModalAlert}
            >
              { modalContent.type === 'success' ? ( <DoneIcon color={'green'} size={50}/> ) : ( <AlertIcon color={'#EBC62A'} size={50} /> )}
            </ModalAlert> 
          </>
        )}
    </Screen>
  )
}