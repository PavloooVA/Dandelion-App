import { View, Text, Image, ScrollView, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import Screen from '../components/ScreenLayout'
import { Stack, useLocalSearchParams, useRouter } from 'expo-router'
import ImageSelected from '../components/ImageSelected'
import { Controller, useForm } from 'react-hook-form'
import InputProduct from '../components/InputProduct'
import { AddImage, AlertIcon, DeleteProduct, DollarIcon, DoneIcon, EditProduct, ProductIcon, SaveIcon } from '../components/Icons'
import ActionButton from '../components/ActionButton'
import ModalAlert from '../components/ModalAlert'
import { supabase } from '../lib/supabase.config'
import LoadIndicator from '../components/LoadIndicator'
import ModalAction from '../components/ModalAction'

export default function ProductDetail() {

  const { productId } = useLocalSearchParams()
  const [showModalAction, setShowModalAction] = useState(false)
  const [showModalAlert, setShowModalAlert] = useState(false)
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [loadUpdate, setLoadUpdate] = useState(false)
  const [modalContent, setModalContent] = useState({
    title: '',
    message: '',
    type: 'success'
  })
  
  const router = useRouter()

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue
  } = useForm({
    defaultValues: {
      product: '',
      cost: '',
      image: ''
    }
  })

  useEffect(() => {
    const getProductById = async () => {
      try {

        const {data, error} = await supabase
        .from('products')
        .select('name, cost, image')
        .eq('id', productId)
        .single();

        if (error) {
          console.error('Error al recupera la info del producto: ', error);
        } else {
          setProduct({
            ...data,
            cost: data.cost ? data.cost.toString() : ''
          })
          setValue('product', data.name || '');
          setValue('cost', data.cost ? data.cost.toString() : '')
          setLoading(false)
        }
      } catch (error) {
        console.error('Error en recuperar info: ', error);
      }
    }

    getProductById()
  }, [productId, setValue])

  const deleteImage = async () => {

    try {

      if (product.image === null) {
       return true
      }

      const imagePath = product.image.split('/').pop();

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
        })

        setShowModalAlert(!showModalAlert)

        setTimeout(() => {
          router.dismissTo('/config_products')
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

  const toogleModalDelete = () => {
    toogleModalAction()
    
    setModalContent({
      title: '¿Eliminar producto?',
      message: 'Esta accion no se puede deshacer'
    })

  }

  const toogleModalAlert = () => {
    setShowModalAlert(!showModalAlert)
  }

    const toogleModalAction = () => {
    setShowModalAction(!showModalAction)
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
              <Text className="font-bold text-2xl text-center py-6">Configuracion de Productos</Text>
              <ImageSelected uri={product.image}/>

              <ActionButton 
                label={'Seleccionar imagen'} 
                bgColor={'dan-blue-600'} 
                primary={false}
                onPress={'handleSelectImage'}
              >
                <AddImage color={'#224c7a'} className="pr-2"/>
              </ActionButton>
    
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
                      error={errors.cost?.message}
                      >
                      <DollarIcon color={"#224c7a"} size={24} className="p-2"/>
                    </InputProduct>
                  )} 
    
                  name='cost'
                />
              </View>
    
              <View className="flex-row justify-around items-center">
              <ActionButton 
                label={'Actualizar producto'} 
                bgColor={'dan-blue-600'} 
                primary={true}
                onPress={toogleModalUpdate}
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
              labelSecondaryButton={modalContent.type === 'update' ? 'Actualizar' : 'Eliminar'}
              primaryAction={showModalAction && toogleModalUpdate}
              secondaryAction={showModalAction ? '' : deleteProduct}
            />
            
             <ModalAlert
              effect={showModalAlert}
              title={modalContent.title}
              label={modalContent.message}
              labelButton={modalContent.type === 'success' ? '¡HECHO!' : '¡OK!'}
              onPress={toogleModalAlert}
            >
              { modalContent.type === 'success' ? ( <DoneIcon color={'green'} size={50}/> ) : ( <AlertIcon color={'#EBC62A'} size={50} /> )}
            </ModalAlert> 
          </>
        )}
    </Screen>
  )
}