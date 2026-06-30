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
            欢迎来到云香书屋&nbsp;&nbsp;&nbsp;
            <a  v-if="user == null||user == ''||user == 'undefined'" @click="toLogin" style="color:#337ab7;cursor:pointer">请登录&nbsp;&nbsp;&nbsp;</a>
            <a @click="toUserInfo" v-if="user != null&&user != ''&&user != 'undefined'" style="color:#337ab7;cursor:pointer">{{user.username}}&nbsp;&nbsp;&nbsp;</a>
            <a v-if="user != null&&user != ''&&user != 'undefined'" @click="logout" style="color:#337ab7;cursor:pointer">注销</a>&nbsp;&nbsp;&nbsp;
            <a v-if="user != null&&user != ''&&user != 'undefined'&&user.identity!='ordinary'" @click="toOrderList" style="color:#337ab7;cursor:pointer">我的订单</a>&nbsp;&nbsp;&nbsp;
            <a v-if="user != null&&user != ''&&user != 'undefined'&&user.identity!='ordinary'" @click="toAdmin" style="color:#337ab7;cursor:pointer">进入后台管理页面</a>
          </div>
      </el-col>
    </el-row>

    <el-row style="width:100%">
      <el-col :span="4"><div class="grid-content"></div></el-col>
      <el-col :span="4">
          <div class="grid-content">
             <router-link :to="{path: 'bookIndex'}" exact>
                 <img style="width:160px;height:80px;" src="@/assets/book1.jpg" title="回到首页">
             </router-link>
          </div>
      </el-col>
      <el-col :span="8"><div class="grid-content"></div></el-col>
      <el-col :span="8">
          <div class="grid-content" style="line-height:80px">
              <button type="button" @click="toShoppingCart" style="background-color: #ff2832;border-color: #ff2832" class="btn btn-info">
                    <span class="glyphicon glyphicon-shopping-cart"></span>
                    我的购物车
              </button>
              <button  v-if="user != null&&user != ''&&user != 'undefined'" type="button" @click="toOrderList" style="background-color: #ff2832;border-color: #ff2832" class="btn btn-info">
                    <span class="glyphicon glyphicon-shopping-cart"></span>
                    我的订单
              </button>
          </div>
      </el-col>
    </el-row>

    <div style="height: 3px; background-color: #ff2832;"></div>

    <!-- 标签页切换 -->
    <el-row style="width:100%">
      <el-col :span="4"><div class="grid-content"></div></el-col>
      <el-col :span="16">
        <div class="tabs-container">
          <div 
            :class="['tab-item', { active: activeTab === 'info' }]" 
            @click="activeTab = 'info'"
          >
            用户信息
          </div>
          <div 
            :class="['tab-item', { active: activeTab === 'address' }]" 
            @click="activeTab = 'address'"
          >
            收货地址
          </div>
        </div>
      </el-col>
      <el-col :span="4"><div class="grid-content"></div></el-col>
    </el-row>

    <!-- 用户信息 -->
    <el-row v-if="activeTab === 'info'" style="width:100%">
        <div class="user-info-container">
              <el-form class="user-info-form" :model="userForm" ref="userForm" label-width="80px" label-color="#fff">
                  <el-form-item label="用户名称">
                      <el-input v-model="userForm.username" readonly></el-input>
                  </el-form-item>
                  <el-form-item label="用户身份">
                      <el-input v-model="userForm.identity" readonly></el-input>
                  </el-form-item>
                  <el-form-item label="">
                        <el-button type="primary" plain @click.prevent="toOrderList">我的订单</el-button>
                        <el-button type="primary" plain @click.prevent="logout">注销</el-button>
                  </el-form-item>
              </el-form>
        </div>
    </el-row>

    <!-- 收货地址管理 -->
    <el-row v-if="activeTab === 'address'" style="width:100%">
      <div class="address-container">
        <!-- 添加地址按钮 -->
        <div class="add-address-btn" @click="openAddAddress">
          <i class="el-icon-plus"></i>
          添加收货地址
        </div>

        <!-- 地址列表 -->
        <div v-if="addressList.length > 0" class="address-list">
          <div 
            v-for="address in addressList" 
            :key="address.id" 
            :class="['address-card', { 'default': address.isDefault }]"
          >
            <div class="address-header">
              <span class="receiver-name">{{ address.receiverName }}</span>
              <span class="receiver-phone">{{ address.receiverMobile }}</span>
              <span v-if="address.isDefault" class="default-tag">默认地址</span>
            </div>
            <div class="address-detail">{{ address.receiverAddress }}</div>
            <div class="address-actions">
              <button @click="editAddress(address)" class="action-btn edit-btn">编辑</button>
              <button v-if="!address.isDefault" @click="setDefault(address.id)" class="action-btn default-btn">设为默认</button>
              <button @click="deleteAddress(address.id)" class="action-btn delete-btn">删除</button>
            </div>
          </div>
        </div>

        <!-- 空地址提示 -->
        <div v-else class="empty-address">
          <i class="el-icon-map-marker"></i>
          <p>暂无收货地址</p>
          <button @click="openAddAddress" class="add-btn">添加收货地址</button>
        </div>
      </div>
    </el-row>

    <!-- 添加/编辑地址弹窗 -->
    <el-dialog 
      :title="addressForm.id ? '编辑收货地址' : '添加收货地址'" 
      v-model="showAddressModal"
      width="500px"
    >
      <el-form :model="addressForm" ref="addressFormRef" label-width="100px">
        <el-form-item label="收货人" prop="receiverName">
          <el-input v-model="addressForm.receiverName" placeholder="请输入收货人姓名"></el-input>
        </el-form-item>
        <el-form-item label="联系电话" prop="receiverMobile">
          <el-input v-model="addressForm.receiverMobile" placeholder="请输入联系电话"></el-input>
        </el-form-item>
        <el-form-item label="收货地址" prop="receiverAddress">
          <el-input 
            v-model="addressForm.receiverAddress" 
            type="textarea" 
            :rows="3"
            placeholder="请输入详细收货地址"
          ></el-input>
        </el-form-item>
        <el-form-item>
          <el-checkbox v-model="addressForm.isDefault">设为默认地址</el-checkbox>
        </el-form-item>
      </el-form>
      <template #footer>
      <div class="dialog-footer">
        <el-button @click="showAddressModal = false">取消</el-button>
        <el-button type="primary" @click="saveAddress">保存</el-button>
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
        this.userForm.username = this.user.username || this.user.userName || '未知用户';
        this.userForm.identity = this.user.identity || this.user.userIdentity || '普通用户';
      } else {
        this.userForm.username = '未知用户';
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
      this.$axios.get('/user/logoutnew').then(res => {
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
    // 获取收货地址列表
    getAddressList() {
      if (!this.user) return;
      this.$axios
        .post('/address/list', { userId: this.user.userId }, { withCredentials: true })
        .then(res => {
          if (res.data && res.data.code === 200) {
            this.addressList = res.data.data || [];
          } else {
            this.addressList = [];
          }
        })
        .catch(err => {
          console.error('获取收货地址失败:', err);
          this.addressList = [];
        });
    },
    // 打开添加地址弹窗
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
    // 编辑地址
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
    // 保存地址
    saveAddress() {
      if (!this.addressForm.receiverName || !this.addressForm.receiverMobile || !this.addressForm.receiverAddress) {
        this.$message.error('请填写完整的地址信息');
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
        // 更新地址
        this.$axios
          .post('/address/update', data, { withCredentials: true })
          .then(res => {
            if (res.data && res.data.code === 200) {
              this.$message.success('地址更新成功');
              this.showAddressModal = false;
              this.getAddressList();
            } else {
              this.$message.error('更新地址失败');
            }
          })
          .catch(err => {
            console.error('更新地址失败:', err);
            this.$message.error('更新地址失败，请稍后重试');
          });
      } else {
        // 添加地址
        this.$axios
          .post('/address/add', data, { withCredentials: true })
          .then(res => {
            if (res.data && res.data.code === 200) {
              this.$message.success('地址添加成功');
              this.showAddressModal = false;
              this.getAddressList();
            } else {
              this.$message.error('添加地址失败');
            }
          })
          .catch(err => {
            console.error('添加地址失败:', err);
            this.$message.error('添加地址失败，请稍后重试');
          });
      }
    },
    // 设置默认地址
    setDefault(addressId) {
      this.$confirm('确定要设为默认地址吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$axios
          .post('/address/setDefault', { id: addressId }, { withCredentials: true })
          .then(res => {
            if (res.data && res.data.code === 200) {
              this.$message.success('设置成功');
              this.getAddressList();
            } else {
              this.$message.error('设置失败');
            }
          })
          .catch(err => {
            console.error('设置默认地址失败:', err);
            this.$message.error('设置失败，请稍后重试');
          });
      }).catch(() => {
        this.$message.info('已取消操作');
      });
    },
    // 删除地址
    deleteAddress(addressId) {
      this.$confirm('确定要删除该地址吗？', '提示', {
        confirmButtonText: '确定删除',
        cancelButtonText: '取消',
        type: 'danger'
      }).then(() => {
        this.$axios
          .post('/address/delete', { id: addressId }, { withCredentials: true })
          .then(res => {
            if (res.data && res.data.code === 200) {
              this.$message.success('删除成功');
              this.getAddressList();
            } else {
              this.$message.error('删除失败');
            }
          })
          .catch(err => {
            console.error('删除地址失败:', err);
            this.$message.error('删除失败，请稍后重试');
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

/* 标签页容器 */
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

/* 地址容器 */
.address-container {
  width: 80%;
  margin: 0 auto;
  padding: 20px;
}

/* 添加地址按钮 */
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

/* 地址列表 */
.address-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-top: 20px;
}

/* 地址卡片 */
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

/* 地址头部 */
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

/* 地址详情 */
.address-detail {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  margin-bottom: 15px;
}

/* 地址操作按钮 */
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

/* 空地址提示 */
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

