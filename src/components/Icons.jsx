import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Ionicons from '@expo/vector-icons/Ionicons';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import AntDesign from '@expo/vector-icons/AntDesign';
import Feather from '@expo/vector-icons/Feather';

export const StoreIcon = (props) => (
  <MaterialIcons name="store" size={24} color="black" {...props}/>
)

export const AddProductIcon = (props) => (
  <MaterialIcons name="add-business" size={24} color="black" {...props} />
)

export const ConfigProductIcon = (props) => (
  <MaterialCommunityIcons name="store-cog" size={24} color="black" {...props}/>
)

export const EditProduct = (props) => (
  <MaterialIcons name="edit" size={24} color="black" {...props} />)

export const DeleteProduct = (props) => (
  <MaterialIcons name="delete-forever" size={24} color="black" {...props} />
)

export const PlusIcon = (props) => (
  <MaterialCommunityIcons name="plus-box" size={24} color="black" {...props} />
)

export const MinusIcon = (props) => (
  <MaterialCommunityIcons name="minus-box" size={24} color="black" {...props} />
)

export const ProductIcon = (props) => (
  <MaterialIcons name="food-bank" size={24} color="black" {...props} />
)

export const DollarIcon = (props) => (
  <FontAwesome5 name="dollar-sign" size={24} color="black" {...props} />
)

export const AddImage = (props) => (
  <MaterialCommunityIcons name="image" size={24} color="black" {...props} />
)

export const EditImage = (props) => (
  <MaterialCommunityIcons name="image-edit" size={24} color="black" {...props} />
)

export const SaveIcon = (props) => (
  <MaterialIcons name="save" size={24} color="black" {...props}/>
)

export const AlertIcon = (props) => (
  <Feather name="alert-circle" size={24} color="black" {...props} />
)

export const DoneIcon = (props) => (
  <FontAwesome5 name="check-circle" size={24} color="black" {...props} />
)

export const EmptyIcon = (props) => (
  <MaterialCommunityIcons name="delete-empty" size={24} color="black" {...props} />
)