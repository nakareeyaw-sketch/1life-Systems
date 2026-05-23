<template>
  <div class="layout-container">
    <AppSidebar />

    <main class="main-content">
      <AppHeader title="รายการ X-ray" />
      <!-- Info Section -->
      <div class="info">
        <!-- Header -->
        <div class="top-section">
          <p class="page-title">รายการ X-ray ที่นำเข้า</p>

          <button class="btn-uploadFile">
            <i class="bi bi-cloud-arrow-up"></i>
            อัปโหลดฟิล์ม X-ray
            <i class="bi bi-chevron-down"></i>
          </button>
        </div>

        <!-- Menu -->
        <div class="menu-tabs">
          <button class="btn-menu active">รายการ X-ray สมอง</button>

          <button class="btn-menu">รายการ X-ray ทรวงอก</button>

          <button class="btn-menu">รายการ X-ray ดวงตา</button>
        </div>

        <!-- Cards -->
        <div class="case-container">
          <div class="case-card active-card">
            <div class="flex items-center gap-1">
              <img :src="list" alt="place" class="img-list" />
              <div class="title">รายการทั้งหมด</div>
              <div class="count">85 เคส</div>
            </div>
          </div>

          <div class="case-card unactive-card">
            <div class="flex items-center gap-1">
              <img :src="process" alt="place" class="img-process" />
              <div class="title">รอยืนยันผล</div>
              <div class="count orange">40 เคส</div>
            </div>
          </div>
          <div class="case-card unactive-card">
            <div class="flex items-center gap-1">
              <img :src="diagnose" alt="place" class="img-diagnose" />
              <div class="title">ยืนยันผลวินิจฉัย</div>
              <div class="count green">45 เคส</div>
            </div>
          </div>
        </div>
      </div>

      <div class="flex items-center gap-4">
        <label class="search">
          <input type="search" class="grow" placeholder="ค้นหา" />
          <i class="bi bi-search"></i>
        </label>

        <div class="filter-label">ความเร่งด่วนของเคส :</div>
        <div class="filter-All">
          <input type="text" placeholder="ทั้งหมด" class="search-input" />
        </div>
        <div class="filter-labelhigh">
          <i class="bi bi-funnel"></i>
          ตัวกรองขั้นสูง
        </div>
        <button class="btn-export">
          <i class="bi bi-upload"></i>
          Export
        </button>
      </div>

      <XrayTable :data="filteredList" />
    </main>
  </div>
</template>

<style>
.info {
  margin-top: 24px;
}

.page-title {
  font-family: Sarabun;
  font-weight: 700;
  font-style: Bold;
  font-size: 24px;
  leading-trim: NONE;
  line-height: 140%;
  letter-spacing: 0%;
  color: #20409c;
}
.top-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.btn-uploadFile {
  height: 48px;
  padding: 0 20px;
  border: none;
  border-radius: 999px;
  background: #20409c;
  color: white;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-size: 16px;
  margin-top: 15px;
}

.btn-export {
  padding: 0 20px;
  border: none;
  border-radius: 999px;
  background: #ffffff;
  color: #20409c;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  border: 1px solid #20409c;
  margin-left: 280px;
  margin-top: 20px;
  width: 120px;
  height: 40px;
}
/* tabs */
.menu-tabs {
  display: flex;
  gap: 24px;
  margin-top: 24px;
  border-bottom: 1px solid #e5e7eb;
}

.btn-menu {
  background: none;
  border: none;
  padding: 14px 0;
  color: #6b7280;
  cursor: pointer;
  font-size: 16px;
}

.btn-menu.active {
  color: #20409c;
  border-bottom: 3px solid #20409c;
  font-weight: 600;
}

/* cards */
.case-container {
  display: flex;
  gap: 16px;
  margin-top: 24px;
}

.case-card {
  flex: 1;
  height: 88px;
  border: 1px solid #ececec;
  border-radius: 16px;
  background: white;
  padding: 20px;
  display: flex;
  align-items: center;
}

.active-card {
  border: 1px solid #20409c;
  background: #f5f7ff;
}

.unactive-card {
  box-shadow: 0px 2px 4px 0px #60617029;

  box-shadow: 0px 0px 1px 0px #28293d0a;
}
.title {
  font-size: 14px;
  color: #6b7280;
}

.count {
  font-size: 24px;
  font-weight: bold;
  color: #20409c;
}

.orange {
  color: #f59e0b;
}

.green {
  color: #22c55e;
}
.search {
  align-items: center;
  margin-top: 20px;
  width: 250px;
  height: 40px;
  border-radius: 32px;
  justify-content: space-between;
  border-width: 1px;
  padding-top: 5px;
  padding-right: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
}
.filter-All {
  align-items: center;
  margin-top: 20px;
  width: 250px;
  height: 40px;
  border-radius: 32px;
  justify-content: space-between;
  border-width: 1px;
  padding-top: 5px;
  padding-right: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
}
.filter-label {
  font-family: Sarabun;
  font-weight: 400;
  font-style: Regular;
  font-size: 14px;
  leading-trim: NONE;
  line-height: 140%;
  letter-spacing: 0%;
  color: #000000;
  margin-top: 20px;
}
.filter-labelhigh {
  font-family: Sarabun;
  font-weight: 500;
  font-style: Medium;
  font-size: 16px;
  leading-trim: NONE;
  line-height: 140%;
  letter-spacing: 0%;
  vertical-align: middle;
  text-decoration: underline;
  text-decoration-style: solid;
  text-decoration-offset: 0%;
  text-decoration-thickness: 0%;
  color: #20409c;
  margin-top: 20px;
}
.bi-funnel {
  color: #20409c;
}
.img-list {
  width: 40px;
  height: 40px;
  margin-right: 10px;
}
.img-process {
  width: 40px;
  height: 40px;
  margin-right: 10px;
}
.img-diagnose {
  width: 40px;
  height: 40px;
  margin-right: 10px;
}
.title {
  font-family: Sarabun;
  font-weight: 500;
  font-style: Medium;
  font-size: 16px;
  leading-trim: NONE;
  line-height: 140%;
  letter-spacing: 0%;
  margin-right: 100px;
  color: #20409c;
}
.bi-chevron-down {
  width: 11.175000190734863;
  height: 6.585000038146973;
}
</style>

<script setup>
import { computed, ref } from "vue";

import AppSidebar from "../components/AppSidebar.vue";
import AppHeader from "../components/AppHeader.vue";
import XrayTable from "../components/XrayTable.vue";
import place from "../assets/image/place.png";
import process from "../assets/image/process.png";
import list from "../assets/image/list.png";
import diagnose from "../assets/image/diagnose.png";
import { xrayList } from "../data/mockData";

// เก็บค่าค้นหา
const search = ref("");

// filter รายชื่อ
const filteredList = computed(() => {
  return xrayList.filter((item) =>
    item.patientName.toLowerCase().includes(search.value.toLowerCase()),
  );
});
</script>
