```javascript
// UserCard 组件测试文件
import { shallowMount } from '@vue/test-utils';
import UserCard from '@/components/UserCard.vue';

describe('UserCard.vue', () => {
  let wrapper;
  const mockUser = {
    firstName: '张',
    lastName: '三',
    age: 28,
    email: 'zhangsan@example.com',
    avatar: 'https://example.com/avatar.jpg'
  };

  beforeEach(() => {
    wrapper = shallowMount(UserCard, {
      propsData: {
        title: '用户信息',
        user: mockUser,
        editable: true
      }
    });
  });

  afterEach(() => {
    wrapper.destroy();
  });

  describe('渲染测试', () => {
    it('组件能够正常挂载', () => {
      expect(wrapper.exists()).toBe(true);
    });

    it('包含用户信息标题', () => {
      expect(wrapper.find('h2').text()).toBe('用户信息');
    });

    it('当有用户数据时显示用户信息区域', () => {
      expect(wrapper.find('.user-info').exists()).toBe(true);
      expect(wrapper.find('.no-user').exists()).toBe(false);
    });

    it('当没有用户数据时显示暂无用户信息', () => {
      const wrapperNoUser = shallowMount(UserCard, {
        propsData: {
          user: null
        }
      });
      expect(wrapperNoUser.find('.no-user').exists()).toBe(true);
      expect(wrapperNoUser.find('.user-info').exists()).toBe(false);
      wrapperNoUser.destroy();
    });
  });

  describe('Props 测试', () => {
    it('title prop 能够正确传递和显示', () => {
      const wrapperCustomTitle = shallowMount(UserCard, {
        propsData: {
          title: '自定义标题',
          user: mockUser
        }
      });
      expect(wrapperCustomTitle.find('h2').text()).toBe('自定义标题');
      wrapperCustomTitle.destroy();
    });

    it('user prop 能够正确传递', () => {
      expect(wrapper.vm.user).toEqual(mockUser);
    });

    it('editable prop 能够正确传递', () => {
      expect(wrapper.vm.editable).toBe(true);
    });
  });

  describe('Data 测试', () => {
    it('初始 isEditing 状态为 false', () => {
      expect(wrapper.vm.isEditing).toBe(false);
    });
  });

  describe('Computed 测试', () => {
    it('fullName 计算属性能够正确拼接姓名', () => {
      expect(wrapper.vm.fullName).toBe('张 三');
    });

    it('fullName 在没有用户数据时返回空字符串', () => {
      const wrapperNoUser = shallowMount(UserCard, {
        propsData: {
          user: null
        }
      });
      expect(wrapperNoUser.vm.fullName).toBe('');
      wrapperNoUser.destroy();
    });

    it('editDisabled 在不可编辑时返回 true', () => {
      const wrapperNotEditable = shallowMount(UserCard, {
        propsData: {
          user: mockUser,
          editable: false
        }
      });
      expect(wrapperNotEditable.vm.editDisabled).toBe(true);
      wrapperNotEditable.destroy();
    });

    it('editDisabled 在没有用户数据时返回 true', () => {
      const wrapperNoUser = shallowMount(UserCard, {
        propsData: {
          user: null,
          editable: true
        }
      });
      expect(wrapperNoUser.vm.editDisabled).toBe(true);
      wrapperNoUser.destroy();
    });
  });

  describe('Methods 测试', () => {
    it('handleEdit 方法能够正确设置 isEditing 状态', () => {
      expect(wrapper.vm.isEditing).toBe(false);
      wrapper.vm.handleEdit();
      expect(wrapper.vm.isEditing).toBe(true);
    });

    it('handleEdit 在没有用户数据时不改变状态', () => {
      const wrapperNoUser = shallowMount(UserCard, {
        propsData: {
          user: null
        }
      });
      expect(wrapperNoUser.vm.isEditing).toBe(false);
      wrapperNoUser.vm.handleEdit();
      expect(wrapperNoUser.vm.isEditing).toBe(false);
      wrapperNoUser.destroy();
    });

    it('reset 方法能够重置 isEditing 状态', () => {
      wrapper.vm.isEditing = true;
      wrapper.vm.reset();
      expect(wrapper.vm.isEditing).toBe(false);
    });
  });

  describe('Events 测试', () => {
    it('点击编辑按钮时触发 edit 事件', async () => {
      await wrapper.find('.edit-btn').trigger('click');
      expect(wrapper.emitted('edit')).toBeTruthy();
      expect(wrapper.emitted('edit')[0][0]).toEqual(mockUser);
    });

    it('调用 handleEdit 时触发 edit 事件', () => {
      wrapper.vm.handleEdit();
      expect(wrapper.emitted('edit')).toBeTruthy();
      expect(wrapper.emitted('edit')[0][0]).toEqual(mockUser);
    });

    it('当 user prop 变化时触发 user-loaded 事件', async () => {
      const newUser = { ...mockUser, firstName: '李' };
      await wrapper.setProps({ user: newUser });
      expect(wrapper.emitted('user-loaded')).toBeTruthy();
      expect(wrapper.emitted('user-loaded')[0][0]).toEqual(newUser);
    });
  });

  describe('Slots 测试', () => {
    it('能够正确渲染默认插槽内容', () => {
      const wrapperWithSlot = shallowMount(UserCard, {
        propsData: {
          user: mockUser
        },
        slots: {
          avatar: '<div class="custom-avatar">自定义头像</div>'
        }
      });
      expect(wrapperWithSlot.find('.custom-avatar').text()).toBe('自定义头像');
      wrapperWithSlot.destroy();
    });
  });
});
```

---

## 测试报告示例

```markdown
# UserCard 组件测试报告

## 测试概览

| 项目 | 结果 |
|------|------|
| **测试文件** | `UserCard.spec.js` |
| **测试时间** | 2024-01-15 14:30:00 |
| **总测试数** | 23 |
| **通过** | 22 ✅ |
| **失败** | 1 ❌ |
| **跳过** | 0 ⏭️ |
| **通过率** | 95.7% |

## 测试套件详情

### UserCard.vue

| 测试用例 | 状态 | 执行时间 |
|----------|------|----------|
| 组件能够正常挂载 | ✅ 通过 | 2ms |
| 包含用户信息标题 | ✅ 通过 | 1ms |
| 当有用户数据时显示用户信息区域 | ✅ 通过 | 1ms |
| ... | ... | ... |

## 失败测试详情

### 某个测试用例

**错误信息：**
```
Expected: true
Received: false
```

**堆栈跟踪：**
```
at Object.<anonymous> (UserCard.spec.js:123:45)
```

## 测试覆盖建议

建议增加以下测试用例：
- 测试用户头像加载失败的情况
- 测试编辑按钮禁用状态的视觉表现
- 增加边界条件测试（user 对象缺少某些字段）

## 依赖安装记录

```
npm install --save-dev --legacy-peer-deps jest@^27.5.1 babel-jest@^27.5.1 @vue/test-utils@^1.3.0 @vue/vue2-jest@^27.0.0 jsdom@^16.7.0 jest-environment-jsdom@^27.5.1 identity-obj-proxy@^3.0.0
added 120 packages in 30s
```

## 测试运行命令

```bash
npm run test:unit -- __tests__/UserCard.spec.js
```
```

---

## 完整执行流程说明

1. **生成测试文件**：自动创建 `__tests__/UserCard.spec.js`
2. **安装依赖**：检查并安装必要的测试依赖
3. **配置环境**：确保 `jest.config.js` 和 `setupTests.js` 存在
4. **运行测试**：执行测试并捕获结果
5. **生成报告**：创建 `__tests__/test-report.md` 文档

