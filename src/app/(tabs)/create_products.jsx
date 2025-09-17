import { useState } from 'react'
import { View, Text, ScrollView } from 'react-native'
import { useForm, Controller} from 'react-hook-form'
import * as ImagePicker from 'expo-image-picker'
import Screen from '../../components/ScreenLayout'
import InputProduct from '../../components/InputProduct'
import ImageSelected from '../../components/ImageSelected'
import ActionButton from '../../components/ActionButton'
import ModalAlert from '../../components/ModalAlert'
import LoadIndicator from '../../components/LoadIndicator'
import ModalAction from '../../components/ModalAction'
import { AddImage, AlertIcon, DollarIcon, DoneIcon, ProductIcon, SaveIcon } from '../../components/Icons'
import { supabase } from '../../lib/supabase.config'

export default function CreateProducts() {
  const [showModal, setShowModal] = useState(false)
  const [showModalAction, setShowModalAction] = useState(false)
  const [loading, setLoading] = useState(false)
  const [imageUrl, setImageUrl] = useState('')
  const [modalContent, setModalContent] = useState({
    title: '',
    message: '',
    type: 'success'
  })

  const toogleModal = () => {
    setShowModal(!showModal)
  } 

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    defaultValues: {
      product: '',
      price: '',
      image: ''
    }
  })

  const errorModal = (title, message) => {
    setModalContent({
      title: title,
      message: message,
      type: 'error'
    })
    setShowModal(!showModal)
  }

  const handleSelectImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes:['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1
    })

    if(!result.canceled) {
      setImageUrl(result.assets[0].uri)
    }
  }

  const uploadImage = async (uri, productData) => {
    try {
      const fileExt = uri.split('.').pop()
      const fileName = productData.product.toLowerCase()
      .replace(/\s+/g, '_')
      .replace(/[^a-zA-Z0-9_.-]/g, '')
      + '_' + Date.now() + '.'+ fileExt;

      const formData = new FormData();
      formData.append('file', {
        uri: uri,
        type: `image/${fileExt}`,
        name: fileName
      })
      
      const { data, error } = await supabase
        .storage
        .from('dandelion-products')
        .upload(fileName, formData, {
          cacheControl: '3600',
          upsert: false
        })

      if (error) {
        console.log('Error al subir la imagen: ', error);
        errorModal('¡ERROR AL SUBIR LA IMAGEN', error);
        return null
      }

      console.log('Archivo subido: ', data);

      const { data: publicUrl} = supabase
        .storage
        .from('dandelion-products')
        .getPublicUrl(fileName)

      console.log('Imagen subida: ', publicUrl);
      return publicUrl.publicUrl

    } catch (error) {
      console.log('Error en uploadImage(): ', error);
      errorModal('¡ERROR AL SUBIR LA IMAGEN', error)
      return null
    }
  }

  const onSubmit = async (productData) => {

    setLoading(true)

    try {
      let imagePublicUrl = null

      if (imageUrl) {
        imagePublicUrl = await uploadImage(imageUrl, productData)
      }

      const {data, error} = await supabase
        .from('products')
        .insert({
          name: productData.product,
          price: productData.price,
          image: imagePublicUrl
        }).select()

      if (error) {
        console.log('Error al subir la info: ', error);
        errorModal('¡HA OCURRIDO UN ERROR REGISTRAR EL PRODUCTO!', error)
      } else {
        console.log('Datos guardados', data);
        reset();
        setImageUrl('')
        setLoading(false)
        setShowModalAction(false)
        setModalContent({
          title: '¡PRODUCTO GUARDADO!',
          message: 'Se ha registrado el producto correctamente',
          type: 'success'
        })
        
        setShowModal(!showModal)
      }
      
    } catch (error) {
      console.log('Error en createNewProduct: ', error);
      errorModal('¡HA OCURRIDO UN ERROR REGISTRAR EL PRODUCTO!', error)
    }
  }

  const onError = (errors) => {
    const firstError = Object.values(errors)[0]?.message;

    setModalContent({
      title: '¡DATOS FALTANTES!',
      message: firstError || 'Faltan datos',
      type: 'warning'
    })
    setShowModalAction(false)
    setShowModal(!showModal)
  }

  const toogleModalAction = () => {
    setShowModalAction(!showModalAction)

    setModalContent({
      title: '¡PRODUCTO SIN IMAGEN!',
      message: 'No se selecciono imagen para este producto. ¿Desea continuar?',
      type: 'warning'
    })
  }

  return (
    <Screen>
      <>
        <ScrollView showsVerticalScrollIndicator={false}>

          <Text className="font-bold text-2xl text-center py-6">Registro de Productos</Text>
          <ImageSelected uri={imageUrl}/>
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

          <View className="mt-6">
          <ActionButton 
            label={'Guardar producto'} 
            bgColor={'dan-blue-600'} 
            primary={true}
            onPress={imageUrl ? handleSubmit(onSubmit, onError) : toogleModalAction}
          >
            <SaveIcon color={'white'} className="pr-2"/>
          </ActionButton>
          </View>

          { loading && <LoadIndicator color={'#224c7a'}/> }

        </ScrollView>

        <ModalAction
          effect={showModalAction}
          title={modalContent.title}
          label={modalContent.message}
          labelPrimaryButton={'Elegir imagen'}
          labelSecondaryButton={'Continuar'}
          primaryAction={toogleModalAction}
          secondaryAction={handleSubmit(onSubmit, onError)}
        />
        
        <ModalAlert
          effect={showModal}
          title={modalContent.title}
          label={modalContent.message}
          labelButton={modalContent.type === 'success' ? '¡HECHO!' : '¡OK!'}
          onPress={toogleModal}
        >
          { modalContent.type === 'success' ? ( <DoneIcon color={'green'} size={50}/> ) : ( <AlertIcon color={'#EBC62A'} size={50} /> )}
        </ModalAlert>
      </>
    </Screen>
  )
}