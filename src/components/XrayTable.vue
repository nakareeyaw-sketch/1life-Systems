<template>
  <table class="xray-table">
    <thead>
      <tr class="header-row" text-sm font-medium>
        <th>
          เลขที่รายการ
          <i class="bi bi-info-circle"></i>
        </th>
        <th>ชื่อผู้ป่วย</th>
        <th>H/N</th>
        <th>ประเภท X-ray</th>
        <th>สถานะรายการ</th>
        <th>
          ผลลัพธ์
          <i class="bi bi-info-circle"></i>
        </th>
        <th>วันที่ X-ray</th>
        <th>จัดการ</th>
      </tr>
    </thead>

    <tbody class="text-sm">
  <tr v-for="item in data" :key="item.id" class="table-row">
    <td>
      <div class="cell-flex">
        <i class="bi bi-dot green"></i>
        <span>{{ item.id }}</span>
      </div>
    </td>

    <td>{{ item.patientName }}</td>

    <td>{{ item.hn }}</td>

    <td>{{ item.type }}</td>

    <td>
      <div class="cell-flex orange">
        <i class="bi bi-clock"></i>
        <span>{{ item.status }}</span>
      </div>
    </td>

    <td>
      <div class="cell-flex green">
        <i class="bi bi-dot"></i>
        <span>{{ item.result }}</span>
      </div>
    </td>

    <td>{{ item.date }}</td>

    <td>
      <div class="action-cell">
        <i class="bi bi-eye-fill"></i>
        <span class="detail">รายละเอียด</span>
      </div>
    </td>
  </tr>
</tbody>
  </table>
</template>

<style>
.bi-dot {
  color: #37c976;
}
.bi-clock {
  color: #fea53f;
}
.xray-table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
}

.xray-table th,
.xray-table td {
  padding: 16px 12px;
  text-align: left;
  vertical-align: middle;
}

.header-row th {
  font-size: 14px;
  font-weight: 500;
  color: #666;
}

.table-row {
  border-bottom: 1px solid #f1f1f1;
}

.cell-flex {
  display: flex;
  align-items: center;
  gap: 8px;
}

.action-cell {
  display: flex;
  align-items: center;
  gap: 8px;
}

.green {
  color: #37c976;
}

.orange {
  color: #fea53f;
}

.bi-eye-fill {
  color: #20409c;
}

.detail {
  font-family: 'Sarabun', sans-serif;
  font-size: 16px;
  font-weight: 500;
  color: #20409c;
  text-decoration: underline;
}
</style>
<script setup>
defineProps({
  data: Array,
});
</script>
