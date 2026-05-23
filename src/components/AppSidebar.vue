<template>
  <aside class="sidebar">
    <!-- Logo -->
    <div class="Head flex items-center gap-4">
      <button class="buttonmenu">
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.13.1/font/bootstrap-icons.min.css"
        />
        <i class="bi bi-list"></i>
      </button>
      <img :src="logoImage" alt="Asset Logo" class="resize-img" />
    </div>

    <nav>
      <RouterLink to="/dashboard" class="menu-item-dashboard">
        <div class="flex items-center gap-4">
          <div>
            <i class="bi bi-columns-gap"></i>
          </div>
          <div class="menu-Dashboard">Dashboard</div>
        </div>
      </RouterLink>

      <RouterLink to="/xray" class="menu-item-xray">
        <div class="flex items-center gap-4">
          <div>
            <i class="bi bi-file-text"></i>
          </div>
          <div class="menu-Xray">รายการ X-ray</div>
        </div>
      </RouterLink>
    </nav>
  </aside>
</template>

<style>
.menu-Dashboard {
  font-family: Sarabun;
  font-weight: 500;
  font-style: Medium;
  font-size: 16px;
  leading-trim: NONE;
  line-height: 140%;
  letter-spacing: 0%;
  color: black;
}
.menu-Xray {
  font-family: Sarabun;
  font-weight: 700;
  font-style: Bold;
  font-size: 16px;
  leading-trim: NONE;
  line-height: 140%;
  letter-spacing: 0%;
  color: white;
  background: #20409c;
}
.resize-img {
  width: 155px;
  height: 35.145347595214844px;
  transform: rotate(0deg);
  opacity: 1;
}
.logo {
  text-align: center;
  margin-bottom: 20px;
}
.bi-list {
  width: 24px;
  height: 24px;
  padding: 10px;
  text-align: center;
}
.buttonmenu {
  background: none;
  border: none;
  cursor: pointer;
  color: #20409c;
}
.menu-item-dashboard {
  display: block;
  padding: 10px 15px;
  text-decoration: none;
  border-radius: 4px;
  margin-bottom: 10px;
  margin-top: 30px;
}
.menu-item-xray {
  display: block;
  padding: 10px 15px;
  text-decoration: none;
  border-radius: 12px;
  margin-bottom: 10px;
  margin-top: 30px;
  background: #20409c;
  color: white; 
}
.bi-columns-gap {
  width: 24px;
  height: 24px;
  padding: 10px;
  text-align: center;
  color: #20409c;
}
.bi-file-text {
  width: 24px;
  height: 24px;
  padding: 10px;
  text-align: center;
  color: #ffffff;
}
</style>

<script setup>
import logoImage from "../assets/image/Logo.png";
// Sidebar menu
</script>
