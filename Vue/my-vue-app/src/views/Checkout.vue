<template>
  <div class="checkout-page">
    <!-- 結帳頁面標題欄 -->
    <div class="checkouts-header">
      <router-link to="/">
        <img class="logo" src="/images/logo.png" alt="logo" title="返回首頁">
      </router-link>
      <router-link to="/products" class="backPd-btn">
        <img src="/images/icon/4781813_bag_buy_cart_market_shop_icon.png" alt="shoppingCar" title="返回商品頁面">
      </router-link>
    </div>

    <!-- 跑馬燈優惠券 -->
    <div class="marquee-container">
      <div 
        class="marquee-content" 
        id="discount-marquee"
        @mouseenter="pauseMarquee"
        @mouseleave="resumeMarquee"
      >
        <span 
          v-for="(item, index) in repeatedMarqueeItems" 
          :key="`${item.discountId}-${index}`"
          class="marquee-item"
          :data-discount="item.discountId"
          @click="handleMarqueeClick(item)"
        >
          {{ item.text }}
        </span>
      </div>
    </div>

    <div class="checkouts-main">
      <!-- 訂單摘要區塊 -->
      <div class="order-list" :class="{ hidden: isOrderListHidden }">
        <div class="list-title-box" @click="toggleOrderList">
          <div class="list-title">
            訂單摘要
            <img 
              src="/images/icon/8674511_ic_fluent_chevron_up_regular_icon.svg" 
              alt=""
              :class="{ rotate: isOrderListHidden }"
            >
          </div>
          <div class="list-title-sum">
            <h5>${{ formatPrice(totalAmount) }}</h5>
          </div>
        </div>

        <!-- 訂單項目 -->
        <div v-for="item in cartItems" :key="`${item.productId}-${item.size}`" class="order-item-box">
          <div 
            class="order-item-img" 
            :style="{ backgroundColor: getProductBg(item.productId) }"
          >
            <span class="order-item-quantity">{{ item.quantity }}</span>
            <h2>{{ extractSizeNumber(item.size) }}</h2>
            <img :src="item.imageUrl || getProductImage(item.productId)" :alt="item.name">
          </div>
          <div class="order-item-info">
            <div class="order-item-sel-box">
              <div class="order-item-name">{{ item.name }}</div>
              <div class="order-item-size">
                <p>{{ item.size }} x 355ml</p>
              </div>
            </div>
            <div class="order-item-subtotal">${{ formatPrice(item.price * item.quantity) }}</div>
          </div>
        </div>

        <!-- 禮物卡/折扣碼輸入 -->
        <form @submit.prevent="applyDiscountCode" class="gift-box">
          <input 
            type="text" 
            v-model="discountCode"
            placeholder="禮物卡或是折扣碼" 
            class="input-box gift-box"
          >
          <button type="submit" class="gift-btn">使用</button>
        </form>

        <!-- 折扣明細 -->
        <div class="discount-box">
          <p>折扣</p>
          <div class="discount-item" id="subtotal-item">
            <p>小計 · <span id="total-items">{{ totalItemsCount }}</span> 件</p>
            <p id="subtotal-amount">${{ formatPrice(subtotal) }}</p>
          </div>
          <div id="discount-items-container">
            <div 
              v-for="(discount, index) in appliedDiscounts" 
              :key="index"
              class="discount-item"
            >
              <p>{{ discount.name }}</p>
              <p>-${{ formatPrice(discount.amount) }}</p>
            </div>
          </div>
        </div>

        <!-- 總計 -->
        <div class="total-box">
          <h4>總計</h4>
          <h5>${{ formatPrice(totalAmount) }}</h5>
        </div>
      </div>

      <!-- 付款表單區塊 -->
      <div class="pay-container">
        <p class="pay-container-title fontSize14 fontGray">快速結帳</p>
        <div class="pay-way-box">
          <img 
            class="pay-way-btn applePay" 
            src="/images/icon/8666205_apple_pay_icon_white.png" 
            alt="applePay"
            @click="handleQuickPay('apple')"
          >
          <img 
            class="pay-way-btn googlePay" 
            src="/images/icon/8546747_google_pay_icon_white.png"
            alt="googlePay"
            @click="handleQuickPay('google')"
          >
          <img 
            class="pay-way-btn amazonPay" 
            src="/images/icon/8666126_amazon_pay_icon_white.png"
            alt="amazonPay"
            @click="handleQuickPay('amazon')"
          >
        </div>
        <p class="fontSize14 fontGray">繼續付款即表示您同意本頁列出的未來費用和取消政策。</p>
        <div class="or-divider"><span>或</span></div>

        <div class="form-box">
          <!-- 訂閱區塊 -->
          <div class="contact-box">
            <div class="contact-box-title">
              <h3>訂閱</h3>
              <router-link 
                v-if="!authStore.isLoggedIn" 
                to="/login" 
                id="login-status-link"
              >
                登入
              </router-link>
              <span v-else id="login-status-link" class="logged-in-text">
                Hi, {{ authStore.user?.username || authStore.user?.email || '使用者' }}
              </span>
            </div>
            <div class="contact-box-emailBox">
              <div class="input-wrapper">
                <input 
                  class="input-box contact-input" 
                  type="email" 
                  id="email" 
                  v-model="formData.email"
                  placeholder="電子郵件"
                  :readonly="authStore.isLoggedIn"
                  :class="{ 'has-value': formData.email }"
                >
                <label for="email" class="floating-label">電子郵件</label>
                <span class="error-message">{{ errors.email }}</span>
              </div>
              <label for="sendemail">
                <input 
                  type="checkbox" 
                  name="interest[]" 
                  id="sendemail" 
                  v-model="formData.sendEmail"
                  value="透過電子郵件向我發送新聞和優惠訊息"
                >
                <span class="fontSize14">透過電子郵件向我發送新聞和優惠訊息</span>
              </label>
            </div>
          </div>

          <!-- 收件資料區塊 -->
          <div class="delivery-box">
            <h3>收件資料</h3>
            <div class="input-wrapper">
              <input 
                class="input-box contact-input" 
                type="text" 
                id="deliveryFirstName" 
                v-model="formData.firstName"
                placeholder="收件人姓" 
                required
                :class="{ 'has-value': formData.firstName, error: errors.firstName }"
              >
              <label for="deliveryFirstName" class="floating-label">收件人姓</label>
              <span class="error-message">{{ errors.firstName }}</span>
            </div>
            <div class="input-wrapper">
              <input 
                class="input-box contact-input" 
                type="text" 
                id="deliveryLaName" 
                v-model="formData.lastName"
                placeholder="收件人名" 
                required
                :class="{ 'has-value': formData.lastName, error: errors.lastName }"
              >
              <label for="deliveryLaName" class="floating-label">收件人名</label>
              <span class="error-message">{{ errors.lastName }}</span>
            </div>
            <div class="input-wrapper">
              <input 
                class="input-box contact-input" 
                type="tel" 
                id="deliveryTel" 
                v-model="formData.phone"
                placeholder="聯絡電話" 
                required
                :class="{ 'has-value': formData.phone, error: errors.phone }"
              >
              <label for="deliveryTel" class="floating-label">聯絡電話</label>
              <span class="error-message">{{ errors.phone }}</span>
            </div>
            <div class="address-box">
              <div class="city-container">
                <div class="city-box">
                  <select 
                    id="city" 
                    class="select-box input-box" 
                    v-model="formData.city"
                    @change="handleCityChange"
                    required
                  >
                    <option value="" selected disabled>中華民國縣市</option>
                    <option v-for="city in cities" :key="city" :value="city">{{ city }}</option>
                  </select>
                </div>
                <div class="dustruct-box">
                  <select 
                    id="district" 
                    class="select-box input-box" 
                    v-model="formData.district"
                    @change="handleDistrictChange"
                    required
                  >
                    <option value="" selected disabled>請先選擇縣市</option>
                    <option v-for="district in districts" :key="district.name" :value="district.name">
                      {{ district.name }}
                    </option>
                  </select>
                </div>
                <input 
                  id="zipcode-input" 
                  class="select-box input-box zipcode-input" 
                  type="text" 
                  readonly
                  v-model="formData.zipcode"
                  placeholder="自動帶入" 
                  title="郵遞區號"
                >
              </div>
              <div class="input-wrapper">
                <input 
                  class="input-box contact-input" 
                  type="text" 
                  id="addressName" 
                  v-model="formData.address"
                  placeholder="收件人地址" 
                  required
                  :class="{ 'has-value': formData.address, error: errors.address }"
                >
                <label for="addressName" class="floating-label">收件人地址</label>
                <span class="error-message">{{ errors.address }}</span>
              </div>
            </div>
          </div>

          <!-- 付款方式區塊 -->
          <div class="paymentMethod-box">
            <h3>付款方式</h3>
            <p class="fontGray fontSize14">所有交易都是安全且加密的。</p>
            <div class="creditCard-box">
              <div class="input-wrapper">
                <input 
                  class="input-box contact-input" 
                  type="text" 
                  id="cardNum" 
                  v-model="formData.cardNumber"
                  inputmode="numeric"
                  maxlength="19" 
                  placeholder="信用卡號" 
                  required
                  @input="formatCardNumber"
                  :class="{ 'has-value': formData.cardNumber, error: errors.cardNumber }"
                >
                <label for="cardNum" class="floating-label">信用卡號 (**** **** **** ****)</label>
                <span class="error-message">{{ errors.cardNumber }}</span>
              </div>

              <div class="card-expiry">
                <select 
                  id="cardMonth" 
                  class="select-box input-box" 
                  v-model="formData.cardMonth"
                  required
                >
                  <option value="" selected disabled>月份</option>
                  <option v-for="month in 12" :key="month" :value="month">
                    {{ String(month).padStart(2, '0') }}
                  </option>
                </select>
                <select 
                  id="cardYear" 
                  class="select-box input-box" 
                  v-model="formData.cardYear"
                  required
                >
                  <option value="" selected disabled>年份</option>
                  <option v-for="year in cardYears" :key="year" :value="year">
                    {{ year }}
                  </option>
                </select>
              </div>

              <div class="input-wrapper">
                <input 
                  class="input-box contact-input" 
                  type="text" 
                  id="cvv" 
                  v-model="formData.cvv"
                  inputmode="numeric"
                  maxlength="4" 
                  placeholder="CVV" 
                  required
                  :class="{ 'has-value': formData.cvv, error: errors.cvv }"
                >
                <label for="cvv" class="floating-label">CVV</label>
                <span class="error-message">{{ errors.cvv }}</span>
              </div>

              <div class="input-wrapper">
                <input 
                  class="input-box contact-input" 
                  type="text" 
                  id="nameOnCard"
                  v-model="formData.nameOnCard"
                  placeholder="持卡人姓名 (與卡片相同)" 
                  required
                  :class="{ 'has-value': formData.nameOnCard, error: errors.nameOnCard }"
                >
                <label for="nameOnCard" class="floating-label">持卡人姓名 (與卡片相同)</label>
                <span class="error-message">{{ errors.nameOnCard }}</span>
              </div>
            </div>
          </div>

          <div class="pay-way-btn pay-now-btn" @click="handlePayment">
            立即付款
          </div>
        </div>

        <!-- 免責聲明 -->
        <div class="disclaimer-box">
          <a href="">退款政策</a>
          <a href="">隱私權政策</a>
          <a href="">服務條款</a>
          <a href="">取消</a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const cartStore = useCartStore()
const authStore = useAuthStore()

// 訂單列表顯示狀態
const isOrderListHidden = ref(false)

// 折扣碼輸入
const discountCode = ref('')

// 表單資料
const formData = ref({
  email: '',
  sendEmail: true,
  firstName: '',
  lastName: '',
  phone: '',
  city: '',
  district: '',
  zipcode: '',
  address: '',
  cardNumber: '',
  cardMonth: '',
  cardYear: '',
  cvv: '',
  nameOnCard: ''
})

// 表單驗證錯誤
const errors = ref({})

// 已套用的折扣
const appliedDiscounts = ref([])

// 跑馬燈狀態
const isMarqueePaused = ref(false)

// 縣市和區域資料
const cities = ref([])
const districts = ref([])

// 台灣縣市區域資料
const taiwanCities = {
  '台北市': [
    { name: '中正區', zipcode: '100' },
    { name: '大同區', zipcode: '103' },
    { name: '中山區', zipcode: '104' },
    { name: '松山區', zipcode: '105' },
    { name: '大安區', zipcode: '106' },
    { name: '萬華區', zipcode: '108' },
    { name: '信義區', zipcode: '110' },
    { name: '士林區', zipcode: '111' },
    { name: '北投區', zipcode: '112' },
    { name: '內湖區', zipcode: '114' },
    { name: '南港區', zipcode: '115' },
    { name: '文山區', zipcode: '116' }
  ],
  '新北市': [
    { name: '板橋區', zipcode: '220' },
    { name: '三重區', zipcode: '241' },
    { name: '中和區', zipcode: '235' },
    { name: '永和區', zipcode: '234' },
    { name: '新莊區', zipcode: '242' },
    { name: '新店區', zipcode: '231' },
    { name: '樹林區', zipcode: '238' },
    { name: '鶯歌區', zipcode: '239' },
    { name: '三峽區', zipcode: '237' },
    { name: '淡水區', zipcode: '251' },
    { name: '汐止區', zipcode: '221' },
    { name: '瑞芳區', zipcode: '224' }
  ],
  '桃園市': [
    { name: '桃園區', zipcode: '330' },
    { name: '中壢區', zipcode: '320' },
    { name: '大溪區', zipcode: '335' },
    { name: '楊梅區', zipcode: '326' },
    { name: '蘆竹區', zipcode: '338' },
    { name: '大園區', zipcode: '337' },
    { name: '龜山區', zipcode: '333' },
    { name: '八德區', zipcode: '334' },
    { name: '龍潭區', zipcode: '325' },
    { name: '平鎮區', zipcode: '324' },
    { name: '新屋區', zipcode: '327' },
    { name: '觀音區', zipcode: '328' }
  ],
  '台中市': [
    { name: '中區', zipcode: '400' },
    { name: '東區', zipcode: '401' },
    { name: '南區', zipcode: '402' },
    { name: '西區', zipcode: '403' },
    { name: '北區', zipcode: '404' },
    { name: '西屯區', zipcode: '407' },
    { name: '南屯區', zipcode: '408' },
    { name: '北屯區', zipcode: '406' },
    { name: '豐原區', zipcode: '420' },
    { name: '東勢區', zipcode: '423' },
    { name: '大甲區', zipcode: '437' },
    { name: '清水區', zipcode: '436' }
  ],
  '台南市': [
    { name: '中西區', zipcode: '700' },
    { name: '東區', zipcode: '701' },
    { name: '南區', zipcode: '702' },
    { name: '北區', zipcode: '704' },
    { name: '安平區', zipcode: '708' },
    { name: '安南區', zipcode: '709' },
    { name: '永康區', zipcode: '710' },
    { name: '歸仁區', zipcode: '711' },
    { name: '新化區', zipcode: '712' },
    { name: '左鎮區', zipcode: '713' },
    { name: '玉井區', zipcode: '714' },
    { name: '楠西區', zipcode: '715' }
  ],
  '高雄市': [
    { name: '新興區', zipcode: '800' },
    { name: '前金區', zipcode: '801' },
    { name: '苓雅區', zipcode: '802' },
    { name: '鹽埕區', zipcode: '803' },
    { name: '鼓山區', zipcode: '804' },
    { name: '旗津區', zipcode: '805' },
    { name: '前鎮區', zipcode: '806' },
    { name: '三民區', zipcode: '807' },
    { name: '左營區', zipcode: '813' },
    { name: '楠梓區', zipcode: '811' },
    { name: '小港區', zipcode: '812' },
    { name: '鳳山區', zipcode: '830' }
  ]
}

// 優惠券資料
const discountTypes = ref({
  1: {
    id: 1,
    name: '歡慶聖誕 88 折',
    type: 'percentage',
    value: 0.12,
    discountType: 'event',
    isActive: true,
    autoApply: true
  },
  2: {
    id: 2,
    name: '登入獲得新好友折價',
    type: 'fixed',
    value: 100,
    discountType: 'newuser',
    isActive: true,
    autoApply: true,
    requiresLogin: true
  },
  3: {
    id: 3,
    name: '使用優惠',
    type: 'coupon',
    value: 200,
    code: 'SODA200',
    discountType: 'coupon',
    isActive: true,
    autoApply: false,
    minAmount: 2500
  },
  4: {
    id: 4,
    name: '30%OFF',
    type: 'percentage',
    value: 0.3,
    code: 'coupon30',
    discountType: 'coupon',
    isActive: true,
    autoApply: false
  },
  5: {
    id: 5,
    name: '50%OFF',
    type: 'percentage',
    value: 0.5,
    code: 'coupon50',
    discountType: 'coupon',
    isActive: true,
    autoApply: false
  },
  6: {
    id: 6,
    name: '70%OFF',
    type: 'percentage',
    value: 0.7,
    code: 'coupon70',
    discountType: 'coupon',
    isActive: true,
    autoApply: false
  }
})

const marqueeItems = ref([
  { discountId: 1, text: '歡慶聖誕 88 折' },
  { discountId: 2, text: '登入獲得新好友折價' },
  { discountId: 3, text: '滿兩千五折兩百' },
  { discountId: 4, text: '30%OFF' },
  { discountId: 5, text: '50%OFF' },
  { discountId: 6, text: '70%OFF' }
])

// 計算屬性
const cartItems = computed(() => cartStore.items)
const totalItemsCount = computed(() => cartStore.totalItems)
const subtotal = computed(() => cartStore.subtotal)

const repeatedMarqueeItems = computed(() => {
  return [...marqueeItems.value, ...marqueeItems.value, ...marqueeItems.value, ...marqueeItems.value]
})

const cardYears = computed(() => {
  const currentYear = new Date().getFullYear()
  const years = []
  for (let i = 0; i < 20; i++) {
    years.push(currentYear + i)
  }
  return years
})

const totalAmount = computed(() => {
  let amount = subtotal.value
  appliedDiscounts.value.forEach(discount => {
    amount -= discount.amount
  })
  return Math.max(0, Math.floor(amount))
})

// 方法
function formatPrice(price) {
  return price.toLocaleString()
}

function getProductBg(productId) {
  if (productId === 1 || productId === 2) {
    return 'var(--product-green-light)'
  } else if (productId === 3 || productId === 4) {
    return 'var(--product-purple-light)'
  } else if (productId === 5 || productId === 6) {
    return 'var(--product-pink-light)'
  }
  return 'var(--main-gray-light)'
}

function getProductImage(productId) {
  if (productId === 1 || productId === 2) {
    return '/images/lemon-lime_mockup.png'
  } else if (productId === 3 || productId === 4) {
    return '/images/grape_mockup.png'
  } else if (productId === 5 || productId === 6) {
    return '/images/strawberry-lemonade_mockup.png'
  }
  return '/images/lemon-lime_mockup.png'
}

function extractSizeNumber(size) {
  const str = String(size)
  const match = str.match(/^(\d{1,2})/)
  return match ? match[1] : str
}

function toggleOrderList() {
  isOrderListHidden.value = !isOrderListHidden.value
}

function pauseMarquee() {
  isMarqueePaused.value = true
  const marqueeContent = document.querySelector('.marquee-content')
  if (marqueeContent) {
    marqueeContent.classList.add('paused')
  }
}

function resumeMarquee() {
  isMarqueePaused.value = false
  const marqueeContent = document.querySelector('.marquee-content')
  if (marqueeContent) {
    marqueeContent.classList.remove('paused')
  }
}

function handleMarqueeClick(item) {
  const discount = discountTypes.value[item.discountId]
  if (!discount || !discount.isActive) return

  // 如果是需要登入的優惠且用戶未登入
  if (discount.requiresLogin && !authStore.isLoggedIn) {
    alert('此優惠需要登入才能使用')
    router.push('/login')
    return
  }

  // 如果是優惠券，自動填入折扣碼
  if (discount.code) {
    discountCode.value = discount.code
    applyDiscountCode()
  } else {
    // 自動套用的優惠
    applyAutoDiscount(discount)
  }
}

function applyAutoDiscount(discount) {
  // 檢查是否已套用
  if (appliedDiscounts.value.some(d => d.id === discount.id)) {
    return
  }

  // 檢查最低消費限制
  if (discount.minAmount && subtotal.value < discount.minAmount) {
    alert(`此優惠需滿 $${discount.minAmount} 才能使用`)
    return
  }

  const discountAmount = calculateDiscountAmount(discount, subtotal.value)
  appliedDiscounts.value.push({
    id: discount.id,
    name: discount.name,
    type: discount.type,
    amount: discountAmount
  })
}

function applyDiscountCode() {
  if (!discountCode.value.trim()) {
    alert('請輸入折扣碼')
    return
  }

  const code = discountCode.value.trim().toUpperCase()
  const discount = Object.values(discountTypes.value).find(
    d => d.code && d.code.toUpperCase() === code && d.isActive
  )

  if (!discount) {
    alert('無效的折扣碼')
    return
  }

  // 檢查是否已套用
  if (appliedDiscounts.value.some(d => d.id === discount.id)) {
    alert('此折扣碼已使用')
    return
  }

  // 檢查最低消費限制
  if (discount.minAmount && subtotal.value < discount.minAmount) {
    alert(`此優惠需滿 $${discount.minAmount} 才能使用`)
    return
  }

  const discountAmount = calculateDiscountAmount(discount, subtotal.value)
  appliedDiscounts.value.push({
    id: discount.id,
    name: discount.name,
    type: discount.type,
    amount: discountAmount
  })

  discountCode.value = ''
  alert('折扣碼套用成功！')
}

function calculateDiscountAmount(discount, currentAmount) {
  if (discount.type === 'percentage') {
    return Math.floor(currentAmount * discount.value)
  } else if (discount.type === 'fixed' || discount.type === 'coupon') {
    return Math.min(discount.value, currentAmount)
  }
  return 0
}

function handleCityChange() {
  const city = formData.value.city
  if (city && taiwanCities[city]) {
    districts.value = taiwanCities[city]
    formData.value.district = ''
    formData.value.zipcode = ''
  } else {
    districts.value = []
  }
}

function handleDistrictChange() {
  const city = formData.value.city
  const district = formData.value.district
  if (city && district && taiwanCities[city]) {
    const districtData = taiwanCities[city].find(d => d.name === district)
    if (districtData) {
      formData.value.zipcode = districtData.zipcode
    }
  }
}

function formatCardNumber() {
  let value = formData.value.cardNumber.replace(/\s/g, '')
  let formatted = value.match(/.{1,4}/g)?.join(' ') || value
  if (formatted.length > 19) {
    formatted = formatted.substring(0, 19)
  }
  formData.value.cardNumber = formatted
}

function validateForm() {
  errors.value = {}

  if (!formData.value.email) {
    errors.value.email = '請輸入電子郵件'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.value.email)) {
    errors.value.email = '請輸入有效的電子郵件'
  }

  if (!formData.value.firstName) {
    errors.value.firstName = '請輸入收件人姓'
  }

  if (!formData.value.lastName) {
    errors.value.lastName = '請輸入收件人名'
  }

  if (!formData.value.phone) {
    errors.value.phone = '請輸入聯絡電話'
  } else if (!/^09\d{8}$/.test(formData.value.phone.replace(/-/g, ''))) {
    errors.value.phone = '請輸入有效的手機號碼'
  }

  if (!formData.value.city) {
    errors.value.city = '請選擇縣市'
  }

  if (!formData.value.district) {
    errors.value.district = '請選擇區域'
  }

  if (!formData.value.address) {
    errors.value.address = '請輸入詳細地址'
  }

  const cardNumber = formData.value.cardNumber.replace(/\s/g, '')
  if (!cardNumber) {
    errors.value.cardNumber = '請輸入信用卡號'
  } else if (cardNumber.length < 13 || cardNumber.length > 19) {
    errors.value.cardNumber = '請輸入有效的信用卡號'
  }

  if (!formData.value.cardMonth) {
    errors.value.cardMonth = '請選擇月份'
  }

  if (!formData.value.cardYear) {
    errors.value.cardYear = '請選擇年份'
  }

  if (!formData.value.cvv) {
    errors.value.cvv = '請輸入CVV'
  } else if (formData.value.cvv.length < 3 || formData.value.cvv.length > 4) {
    errors.value.cvv = '請輸入有效的CVV'
  }

  if (!formData.value.nameOnCard) {
    errors.value.nameOnCard = '請輸入持卡人姓名'
  }

  return Object.keys(errors.value).length === 0
}

function handleQuickPay(type) {
  alert(`${type} Pay 功能開發中`)
}

async function handlePayment() {
  if (cartItems.value.length === 0) {
    alert('購物車是空的')
    return
  }

  if (!validateForm()) {
    alert('請填寫完整的表單資料')
    return
  }

  // 這裡可以調用付款 API
  try {
    // const response = await fetch('/api/checkout', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({
    //     items: cartItems.value,
    //     formData: formData.value,
    //     discounts: appliedDiscounts.value,
    //     total: totalAmount.value
    //   })
    // })

    alert('付款成功！訂單已建立。')
    cartStore.clearCart()
    router.push('/order-history')
  } catch (error) {
    console.error('付款失敗:', error)
    alert('付款失敗，請稍後再試')
  }
}

// 初始化
onMounted(() => {
  // 初始化縣市列表
  cities.value = Object.keys(taiwanCities)

  // 如果用戶已登入，自動填入資料
  if (authStore.isLoggedIn && authStore.user) {
    const user = authStore.user
    formData.value.email = user.email || ''
    formData.value.firstName = user.lastName || ''
    formData.value.lastName = user.firstName || ''
    formData.value.phone = user.phoneNumber || '09'
  }

  // 自動套用優惠
  Object.values(discountTypes.value).forEach(discount => {
    if (discount.autoApply && discount.isActive) {
      if (!discount.requiresLogin || authStore.isLoggedIn) {
        applyAutoDiscount(discount)
      }
    }
  })
})
</script>

<style>
/* 導入結帳頁面樣式 */
@import '@/assets/css/checkouts.css';
</style>

