<template>
  <div style="width:100%;margin:0px">
    <el-row style="width:100%">
      <el-col :span="4"><div class="grid-content bg-purple"></div></el-col>
      <el-col :span="4"><div class="grid-content bg-purple-light"></div></el-col>
      <el-col :span="2"><div class="grid-content bg-purple"></div></el-col>
      <el-col :span="2"><div class="grid-content bg-purple-light"></div></el-col>
      <el-col :span="12">
          <div class="grid-content bg-purple">
            <router-link :to="{path: 'bookIndex'}" exact>
                <a title="回到首页">【回到首页】</a>
             </router-link>
            娆㈣繋鏉ュ埌浜戦涔﹀眿&nbsp;&nbsp;&nbsp;
            <a  v-if="user == null||user == ''||user == 'undefined'" @click="toLogin" style="color:#337ab7;cursor:pointer">璇风櫥褰?nbsp;&nbsp;&nbsp;</a>
            <a @click="toUserInfo" v-if="user != null&&user != ''&&user != 'undefined'" style="color:#337ab7;cursor:pointer">{{user.username}}&nbsp;&nbsp;&nbsp;</a>
            <a v-if="user != null&&user != ''&&user != 'undefined'" @click="logout" style="color:#337ab7;cursor:pointer">娉ㄩ攢</a>&nbsp;&nbsp;&nbsp;
            <a v-if="user != null&&user != ''&&user != 'undefined'&&user.identity!='ordinary'" @click="toOrderList" style="color:#337ab7;cursor:pointer">鎴戠殑璁㈠崟</a>&nbsp;&nbsp;&nbsp;
            <a v-if="user != null&&user != ''&&user != 'undefined'&&user.identity!='ordinary'" @click="toAdmin" style="color:#337ab7;cursor:pointer">杩涘叆鍚庡彴绠＄悊椤甸潰</a>
          </div>
      </el-col>
    </el-row>

    <el-row style="width:100%">
      <el-col :span="4"><div class="grid-content"></div></el-col>
      <el-col :span="4">
          <div class="grid-content">
             <router-link :to="{path: 'bookIndex'}" exact>
                 <img style="width:160px;height:80px;" src="@/assets/img/book1.jpg" title="鍥炲埌棣栭〉">
             </router-link>
          </div>
      </el-col>
      <el-col :span="8"><div class="grid-content"></div></el-col>
      <el-col :span="8">
          <div class="grid-content" style="line-height:80px">
              <button type="button" @click="toShoppingCart" style="background-color: #ff2832;border-color: #ff2832" class="btn btn-info">
                    <span class="glyphicon glyphicon-shopping-cart"></span>
                    鎴戠殑璐墿杞?
              </button>
              <button  v-if="user != null&&user != ''&&user != 'undefined'" type="button" @click="toOrderList" style="background-color: #ff2832;border-color: #ff2832" class="btn btn-info">
                    <span class="glyphicon glyphicon-shopping-cart"></span>
                    鎴戠殑璁㈠崟
              </button>
          </div>
      </el-col>
    </el-row>

    <div style="height: 3px; background-color: #ff2832;"></div>

    <!-- 鏍囩椤靛垏鎹?-->
    <el-row style="width:100%">
      <el-col :span="4"><div class="grid-content"></div></el-col>
      <el-col :span="16">
        <div class="tabs-container">
          <div 
            :class="['tab-item', { active: activeTab === 'info' }]" 
            @click="activeTab = 'info'"
          >
            鐢ㄦ埛淇℃伅
          </div>
          <div 
            :class="['tab-item', { active: activeTab === 'address' }]" 
            @click="activeTab = 'address'"
          >
            鏀惰揣鍦板潃
          </div>
        </div>
      </el-col>
      <el-col :span="4"><div class="grid-content"></div></el-col>
    </el-row>

    <!-- 鐢ㄦ埛淇℃伅 -->
    <el-row v-if="activeTab === 'info'" style="width:100%">
        <div class="user-info-container">
              <el-form class="user-info-form" :model="userForm" ref="userForm" label-width="80px" label-color="#fff">
                  <el-form-item label="鐢ㄦ埛鍚嶇О">
                      <el-input v-model="userForm.username" readonly></el-input>
                  </el-form-item>
                  <el-form-item label="鐢ㄦ埛韬唤">
                      <el-input v-model="userForm.identity" readonly></el-input>
                  </el-form-item>
                  <el-form-item label="">
                        <el-button type="primary" plain @click.prevent="toOrderList">鎴戠殑璁㈠崟</el-button>
                        <el-button type="primary" plain @click.prevent="logout">娉ㄩ攢</el-button>
                  </el-form-item>
              </el-form>
        </div>
    </el-row>

    <!-- 鏀惰揣鍦板潃绠＄悊 -->
    <el-row v-if="activeTab === 'address'" style="width:100%">
      <div class="address-container">
        <!-- 娣诲姞鍦板潃鎸夐挳 -->
        <div class="add-address-btn" @click="openAddAddress">
          <i class="el-icon-plus"></i>
          娣诲姞鏀惰揣鍦板潃
        </div>

        <!-- 鍦板潃鍒楄〃 -->
        <div v-if="addressList.length > 0" class="address-list">
          <div 
            v-for="address in addressList" 
            :key="address.id" 
            :class="['address-card', { 'default': address.isDefault }]"
          >
            <div class="address-header">
              <span class="receiver-name">{{ address.receiverName }}</span>
              <span class="receiver-phone">{{ address.receiverMobile }}</span>
              <span v-if="address.isDefault" class="default-tag">榛樿鍦板潃</span>
            </div>
            <div class="address-detail">{{ address.receiverAddress }}</div>
            <div class="address-actions">
              <button @click="editAddress(address)" class="action-btn edit-btn">缂栬緫</button>
              <button v-if="!address.isDefault" @click="setDefault(address.id)" class="action-btn default-btn">璁句负榛樿</button>
              <button @click="deleteAddress(address.id)" class="action-btn delete-btn">鍒犻櫎</button>
            </div>
          </div>
        </div>

        <!-- 绌哄湴鍧€鎻愮ず -->
        <div v-else class="empty-address">
          <i class="el-icon-map-marker"></i>
          <p>鏆傛棤鏀惰揣鍦板潃</p>
          <button @click="openAddAddress" class="add-btn">娣诲姞鏀惰揣鍦板潃</button>
        </div>
      </div>
    </el-row>

    <!-- 娣诲姞/缂栬緫鍦板潃寮圭獥 -->
    <el-dialog 
      :title="addressForm.id ? '缂栬緫鏀惰揣鍦板潃' : '娣诲姞鏀惰揣鍦板潃'" 
      v-model="showAddressModal"
      width="500px"
    >
      <el-form :model="addressForm" ref="addressFormRef" label-width="100px">
                  <el-form-item label="收货人" prop="receiverName">
          <el-input v-model="addressForm.receiverName" placeholder="璇疯緭鍏ユ敹璐т汉濮撳悕"></el-input>
        </el-form-item>
        <el-form-item label="鑱旂郴鐢佃瘽" prop="receiverMobile">
          <el-input v-model="addressForm.receiverMobile" placeholder="请输入联系电话"></el-input>
        </el-form-item>
        <el-form-item label="鏀惰揣鍦板潃" prop="receiverAddress">
          <el-input 
            v-model="addressForm.receiverAddress" 
            type="textarea" 
            :rows="3"
            placeholder="璇疯緭鍏ヨ缁嗘敹璐у湴鍧€"
          ></el-input>
        </el-form-item>
        <el-form-item>
          <el-checkbox v-model="addressForm.isDefault">璁句负榛樿鍦板潃</el-checkbox>
        </el-form-item>
      </el-form>
      <template #footer>
      <div class="dialog-footer">
        <el-button @click="showAddressModal = false">鍙栨秷</el-button>
        <el-button type="primary" @click="saveAddress">淇濆瓨</el-button>
      </div>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import storage from '@/libs/storage';
import { delCookie } from '@/util';
import { useUserStore } from '@/stores/userStore';

export default {
  name: 'UserInfo',
  data() {
    const { state } = useUserStore()
    return {
      user: state.userInfo || storage.get('user'),
      userForm: {
        username: '',
        identity: ''
      },
      activeTab: 'info',
      addressList: [],
      showAddressModal: false,
      addressForm: {
        id: null,
        receiverName: '',
        receiverMobile: '',
        receiverAddress: '',
        isDefault: false
      }
    };
  },
  created() {
    this.initUserForm();
    this.getAddressList();
  },
  methods: {
    initUserForm() {
      if (this.user) {
        this.userForm.username = this.user.username || this.user.userName || '鏈煡鐢ㄦ埛';
        this.userForm.identity = this.user.identity || this.user.userIdentity || '普通用户';
      } else {
        this.userForm.username = '鏈煡鐢ㄦ埛';
        this.userForm.identity = '未登录';
      }
    },
    toBookIndex() {
      this.$router.push({
        path: '/'
      });
    },
    toOrderList() {
      this.$router.push({
        path: '/orderList'
      });
    },
    logout() {
      const { logout: storeLogout } = useUserStore()
      this.$axios.get('/api/user/auth/logout').then(res => {
        if (res.data === 'logoutnew') {
          storage.set('user', '');
          delCookie('userId');
          delCookie('uuid');
          delCookie('st');
          storeLogout()
          this.$router.push({
            path: '/'
          });
        }
      });
    },
    toShoppingCart() {
      this.$router.push({
        path: '/shoppingCart'
      });
    },
    toAdmin() {
      this.$router.push('/admin');
    },
    toLogin() {
      this.$router.push({
        path: '/login'
      });
    },
    // 鑾峰彇鏀惰揣鍦板潃鍒楄〃
    getAddressList() {
      if (!this.user) return;
      this.$axios
        .get('/api/user/addresses', { withCredentials: true })
        .then(res => {
          if (res.data && res.data.code === 200) {
            this.addressList = res.data.data || [];
          } else {
            this.addressList = [];
          }
        })
        .catch(err => {
          console.error('鑾峰彇鏀惰揣鍦板潃澶辫触:', err);
          this.addressList = [];
        });
    },
    // 鎵撳紑娣诲姞鍦板潃寮圭獥
    openAddAddress() {
      this.addressForm = {
        id: null,
        receiverName: '',
        receiverMobile: '',
        receiverAddress: '',
        isDefault: false
      };
      this.showAddressModal = true;
    },
    // 缂栬緫鍦板潃
    editAddress(address) {
      this.addressForm = {
        id: address.id,
        receiverName: address.receiverName,
        receiverMobile: address.receiverMobile,
        receiverAddress: address.receiverAddress,
        isDefault: address.isDefault
      };
      this.showAddressModal = true;
    },
    // 淇濆瓨鍦板潃
    saveAddress() {
      if (!this.addressForm.receiverName || !this.addressForm.receiverMobile || !this.addressForm.receiverAddress) {
        this.$message.error('璇峰～鍐欏畬鏁寸殑鍦板潃淇℃伅');
        return;
      }

      const data = {
        userId: this.user.userId,
        receiverName: this.addressForm.receiverName,
        receiverMobile: this.addressForm.receiverMobile,
        receiverAddress: this.addressForm.receiverAddress,
        isDefault: this.addressForm.isDefault
      };

      if (this.addressForm.id) {
        data.id = this.addressForm.id;
        // 鏇存柊鍦板潃
        this.$axios
          .put(`/api/user/addresses/${this.addressForm.id}`, data, { withCredentials: true })
          .then(res => {
            if (res.data && res.data.code === 200) {
              this.$message.success('鍦板潃鏇存柊鎴愬姛');
              this.showAddressModal = false;
              this.getAddressList();
            } else {
              this.$message.error('鏇存柊鍦板潃澶辫触');
            }
          })
          .catch(err => {
            console.error('鏇存柊鍦板潃澶辫触:', err);
            this.$message.error('鏇存柊鍦板潃澶辫触锛岃绋嶅悗閲嶈瘯');
          });
      } else {
        // 娣诲姞鍦板潃
        this.$axios
          .post('/api/user/addresses', data, { withCredentials: true })
          .then(res => {
            if (res.data && res.data.code === 200) {
              this.$message.success('鍦板潃娣诲姞鎴愬姛');
              this.showAddressModal = false;
              this.getAddressList();
            } else {
              this.$message.error('娣诲姞鍦板潃澶辫触');
            }
          })
          .catch(err => {
            console.error('娣诲姞鍦板潃澶辫触:', err);
            this.$message.error('娣诲姞鍦板潃澶辫触锛岃绋嶅悗閲嶈瘯');
          });
      }
    },
    // 璁剧疆榛樿鍦板潃
    setDefault(addressId) {
      this.$confirm('纭畾瑕佽涓洪粯璁ゅ湴鍧€鍚楋紵', '鎻愮ず', {
        confirmButtonText: '纭畾',
        cancelButtonText: '鍙栨秷',
        type: 'warning'
      }).then(() => {
        this.$axios
          .put(`/api/user/addresses/${addressId}/default`, null, { withCredentials: true })
          .then(res => {
            if (res.data && res.data.code === 200) {
              this.$message.success('璁剧疆鎴愬姛');
              this.getAddressList();
            } else {
              this.$message.error('璁剧疆澶辫触');
            }
          })
          .catch(err => {
            console.error('璁剧疆榛樿鍦板潃澶辫触:', err);
            this.$message.error('璁剧疆澶辫触锛岃绋嶅悗閲嶈瘯');
          });
      }).catch(() => {
        this.$message.info('已取消操作');
      });
    },
    // 鍒犻櫎鍦板潃
    deleteAddress(addressId) {
      this.$confirm('纭畾瑕佸垹闄よ鍦板潃鍚楋紵', '鎻愮ず', {
        confirmButtonText: '纭畾鍒犻櫎',
        cancelButtonText: '鍙栨秷',
        type: 'danger'
      }).then(() => {
        this.$axios
          .delete(`/api/user/addresses/${addressId}`, { withCredentials: true })
          .then(res => {
            if (res.data && res.data.code === 200) {
              this.$message.success('鍒犻櫎鎴愬姛');
              this.getAddressList();
            } else {
              this.$message.error('鍒犻櫎澶辫触');
            }
          })
          .catch(err => {
            console.error('鍒犻櫎鍦板潃澶辫触:', err);
            this.$message.error('鍒犻櫎澶辫触锛岃绋嶅悗閲嶈瘯');
          });
      }).catch(() => {
        this.$message.info('已取消操作');
      });
    }
  }
};
</script>

<style scoped>
.el-row {
  margin-bottom: 20px;
}
.el-row:last-child {
  margin-bottom: 0;
}
.el-col {
  border-radius: 4px;
}
.bg-purple-dark {
  background: #99a9bf;
}
.bg-purple {
  background: #f2f2f2;
}
.bg-purple-light {
  background: #f2f2f2;
}
.grid-content {
  border-radius: 0px;
  min-height: 36px;
  line-height: 36px;
  font-family: "Arial";
  font-size: 14px;
}
.row-bg {
  padding: 10px 0;
  background-color: #f2f2f2;
}
.btn-info {
  color: #fff;
  background-color: #5bc0de;
  border-color: #46b8da;
}
.user-info-container {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background-size: cover;
}

.user-info-form {
  width: 614px;
}

/* 鏍囩椤靛鍣?*/
.tabs-container {
  display: flex;
  gap: 10px;
  padding: 10px 0;
}

.tab-item {
  padding: 10px 30px;
  font-size: 14px;
  color: #666;
  cursor: pointer;
  border-radius: 6px;
  transition: all 0.3s ease;
}

.tab-item:hover {
  background-color: #f0f0f0;
}

.tab-item.active {
  background-color: #1e3a5f;
  color: #fff;
}

/* 鍦板潃瀹瑰櫒 */
.address-container {
  width: 80%;
  margin: 0 auto;
  padding: 20px;
}

/* 娣诲姞鍦板潃鎸夐挳 */
.add-address-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 15px;
  border: 2px dashed #ddd;
  border-radius: 8px;
  color: #999;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.add-address-btn:hover {
  border-color: #1e3a5f;
  color: #1e3a5f;
}

/* 鍦板潃鍒楄〃 */
.address-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-top: 20px;
}

/* 鍦板潃鍗＄墖 */
.address-card {
  background-color: #fff;
  border: 1px solid #e8e8e8;
  border-radius: 8px;
  padding: 20px;
  transition: all 0.3s ease;
}

.address-card:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.address-card.default {
  border-color: #1e3a5f;
  background-color: #f8fafc;
}

/* 鍦板潃澶撮儴 */
.address-header {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 10px;
}

.receiver-name {
  font-size: 16px;
  font-weight: bold;
  color: #333;
}

.receiver-phone {
  font-size: 14px;
  color: #666;
}

.default-tag {
  padding: 3px 8px;
  background-color: #1e3a5f;
  color: #fff;
  font-size: 12px;
  border-radius: 4px;
}

/* 鍦板潃璇︽儏 */
.address-detail {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  margin-bottom: 15px;
}

/* 鍦板潃鎿嶄綔鎸夐挳 */
.address-actions {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
}

.action-btn {
  padding: 6px 16px;
  border: none;
  border-radius: 4px;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.edit-btn {
  background-color: #f5f5f5;
  color: #666;
}

.edit-btn:hover {
  background-color: #e8e8e8;
}

.default-btn {
  background-color: #1e3a5f;
  color: #fff;
}

.default-btn:hover {
  background-color: #2d5a87;
}

.delete-btn {
  background-color: #fff0f0;
  color: #ff4d4f;
}

.delete-btn:hover {
  background-color: #ffe0e0;
}

/* 绌哄湴鍧€鎻愮ず */
.empty-address {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 0;
}

.empty-address i {
  font-size: 64px;
  color: #d9d9d9;
  margin-bottom: 20px;
}

.empty-address p {
  font-size: 16px;
  color: #999;
  margin-bottom: 20px;
}

.empty-address .add-btn {
  padding: 10px 30px;
  background-color: #1e3a5f;
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
}

.empty-address .add-btn:hover {
  background-color: #2d5a87;
}
</style>

