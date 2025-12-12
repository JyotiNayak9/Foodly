import { createRoot } from 'react-dom/client'
import './assets/css/main.css'
import RouterConfig from './config/router.config'

createRoot(document.getElementById('root')).render(
<>
   <RouterConfig/>
</>
)
