import { createRouter, createWebHistory } from 'vue-router'
import XrayView from '../views/XrayView.vue'

// กำหนดเส้นทางแต่ละหน้า
const routes = [
  {
    path: '/xray',
    name: 'xray',
    component: XrayView
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router