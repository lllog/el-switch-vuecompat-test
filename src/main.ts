import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

import {
  renderWithQiankun,
  qiankunWindow,
  type QiankunProps,
} from 'vite-plugin-qiankun/dist/helper'

import App from './App.vue'
import router from './router'

function render(props: QiankunProps) {
  console.log(props)
  const app = createApp(App)
  app.use(ElementPlus)
  app.use(createPinia())
  app.use(router)

  app.mount('#app')
}

renderWithQiankun({
  mount(props) {
    console.log('mount')
    render(props)
  },
  bootstrap() {
    console.log('bootstrap')
  },
  unmount(props: QiankunProps) {
    console.log('unmount')
    const { container } = props
    const mountRoot = container?.querySelector('#root')
    ReactDOM.unmountComponentAtNode(mountRoot || document.querySelector('#root'))
  },
})

if (!qiankunWindow.__POWERED_BY_QIANKUN__) {
  render({})
}
