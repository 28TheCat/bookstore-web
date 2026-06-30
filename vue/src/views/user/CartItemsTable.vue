<template>
  <div class="row" id="cart_table_div">
    <table id="cart_table" border="0" cellpadding="0" cellspacing="0">
      <thead>
        <tr id="table_head">
          <th v-if="showCheckbox" width="10%">
            <input type="checkbox" :checked="allChecked" @change="onToggleAll"> 全选
          </th>
          <th width="30%">商品信息</th>
          <th width="10%">单价（元）</th>
          <th width="10%">数量</th>
          <th width="10%">小计（元）</th>
          <th v-if="showActions" width="10%">操作</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="([key, value]) in itemEntries"
          :key="key"
          class="cart_item"
        >
          <td v-if="showCheckbox" class="tcol1">
            <input
              class="checkItem"
              type="checkbox"
              :checked="isSelected(value.bookInfo.bookId)"
              @change="onToggleItem(value.bookInfo.bookId, $event.target.checked)"
            >
          </td>
          <td style="text-align: left; vertical-align: middle;">
            <div style="display: flex; align-items: center; gap: 10px; height: 80px;">
              <a
                style="cursor:pointer; display: flex; align-items: center;"
                @click="$emit('click-book', value.bookInfo.bookId)"
              >
                <img
                  :src="imageResolver(value.bookInfo.imageUrl)"
                  width="60px"
                  height="80px"
                  style="object-fit: cover;"
                >
              </a>
              <span
                style="cursor:pointer; display: flex; align-items: center; flex: 1;"
                @click="$emit('click-book', value.bookInfo.bookId)"
              >
                {{ value.bookInfo.name }}
              </span>
            </div>
          </td>
          <td style="text-align: center; vertical-align: middle;">
            <span class="red">￥{{ formatPrice(value.bookInfo.price) }}</span>
          </td>
          <td style="text-align: center; vertical-align: middle;">
            <el-input-number
              v-if="editableQuantity"
              :model-value="value.buyNum"
              :min="1"
              :max="99"
              size="small"
              controls
              style="vertical-align: middle;"
              @update:model-value="(newNum) => $emit('update-buy-num', key, newNum)"
            />
            <div v-else class="num">
              <input type="text" disabled class="buy_num" :value="value.buyNum">
            </div>
          </td>
          <td style="text-align: center; vertical-align: middle;">
            <span class="red">￥</span>
            <span class="red subTotal">{{ formatPrice(value.subTotal) }}</span>
          </td>
          <td v-if="showActions" style="text-align: center; vertical-align: middle;">
            <a @click="$emit('delete-item', value)">删除</a>
          </td>
        </tr>

        <tr class="tfoot">
          <td class="tcol1">
            <span>店铺合计 </span>
          </td>
          <td :colspan="summarySpacerColspan"></td>
          <td style="text-align: right; vertical-align: middle; font-weight: bold;">总计:</td>
          <td class="shop_total" style="text-align: center; vertical-align: middle;">
            {{ formatPrice(total) }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import { computed, defineComponent } from 'vue'

export default defineComponent({
  name: 'CartItemsTable',
  props: {
    cartItems: {
      type: Object,
      default: () => ({})
    },
    total: {
      type: [Number, String],
      default: 0
    },
    selectedIds: {
      type: Array,
      default: () => []
    },
    showCheckbox: {
      type: Boolean,
      default: false
    },
    editableQuantity: {
      type: Boolean,
      default: false
    },
    showActions: {
      type: Boolean,
      default: false
    },
    imageResolver: {
      type: Function,
      default: (url) => url || ''
    }
  },
  emits: ['toggle-all', 'toggle-item', 'click-book', 'update-buy-num', 'delete-item'],
  setup (props, { emit }) {
    const itemEntries = computed(() => Object.entries(props.cartItems || {}))

    const selectedSet = computed(() => {
      const set = new Set()
      props.selectedIds.forEach((id) => set.add(String(id)))
      return set
    })

    const allChecked = computed(() => {
      if (!props.showCheckbox) {
        return false
      }
      if (itemEntries.value.length === 0) {
        return false
      }
      return itemEntries.value.every(([, value]) => selectedSet.value.has(String(value.bookInfo.bookId)))
    })

    const summarySpacerColspan = computed(() => {
      const totalColumns = 4 + (props.showCheckbox ? 1 : 0) + (props.showActions ? 1 : 0)
      return Math.max(0, totalColumns - 3)
    })

    const isSelected = (bookId) => selectedSet.value.has(String(bookId))

    const onToggleAll = (checked) => {
      emit('toggle-all', checked)
    }

    const onToggleItem = (bookId, checked) => {
      emit('toggle-item', { bookId, checked })
    }

    const formatPrice = (value) => {
      if (value === null || value === undefined || value === '') {
        return '0.00'
      }
      const num = Number(value)
      return Number.isNaN(num) ? value : num.toFixed(2)
    }

    return {
      itemEntries,
      allChecked,
      summarySpacerColspan,
      isSelected,
      onToggleAll,
      onToggleItem,
      formatPrice
    }
  }
})
</script>
