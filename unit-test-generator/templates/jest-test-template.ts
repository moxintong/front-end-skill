// {{ComponentName}} 组件测试文件
import { shallowMount, mount } from '@vue/test-utils';
import {{ComponentName}} from '@/{{ComponentPath}}/{{ComponentName}}.vue';

describe('{{ComponentName}}.vue', () => {
  let wrapper: any;
  
  {{#hasProps}}
  const defaultProps = {
    {{#props}}
    {{name}}: {{defaultValue}},
    {{/props}}
  };
  {{/hasProps}}

  beforeEach(() => {
    wrapper = shallowMount({{ComponentName}}, {
      {{#hasProps}}
      propsData: defaultProps,
      {{/hasProps}}
      {{#hasSlots}}
      slots: {},
      {{/hasSlots}}
      {{#hasMocks}}
      mocks: {},
      {{/hasMocks}}
      {{#hasStubs}}
      stubs: {}
      {{/hasStubs}}
    });
  });

  afterEach(() => {
    wrapper.destroy();
  });

  describe('渲染测试', () => {
    it('组件能够正常挂载', () => {
      expect(wrapper.exists()).toBe(true);
    });

    {{#hasKeyElements}}
    it('包含关键 DOM 元素', () => {
      {{#keyElements}}
      expect(wrapper.find('{{selector}}').exists()).toBe(true);
      {{/keyElements}}
    });
    {{/hasKeyElements}}
  });

  {{#hasProps}}
  describe('Props 测试', () => {
    {{#props}}
    it('{{name}} prop 能够正确传递', () => {
      expect(wrapper.vm.{{name}}).toEqual(defaultProps.{{name}});
    });

    it('{{name}} prop 能够正确更新', async () => {
      const newValue = {{newValueExample}};
      await wrapper.setProps({ {{name}}: newValue });
      expect(wrapper.vm.{{name}}).toEqual(newValue);
    });
    {{/props}}
  });
  {{/hasProps}}

  {{#hasData}}
  describe('Data 测试', () => {
    {{#data}}
    it('初始 {{name}} 状态为 {{defaultValue}}', () => {
      expect(wrapper.vm.{{name}}).toEqual({{defaultValue}});
    });
    {{/data}}
  });
  {{/hasData}}

  {{#hasComputed}}
  describe('Computed 测试', () => {
    {{#computed}}
    it('{{name}} 计算属性能够正确计算', () => {
      {{#dependencies}}
      wrapper.vm.{{name}} = {{value}};
      {{/dependencies}}
      expect(wrapper.vm.{{name}}).toEqual({{expectedValue}});
    });
    {{/computed}}
  });
  {{/hasComputed}}

  {{#hasMethods}}
  describe('Methods 测试', () => {
    {{#methods}}
    it('{{name}} 方法能够正确执行', () => {
      wrapper.vm.{{name}}({{params}});
      {{#expectations}}
      expect({{statement}}).{{matcher}}({{expected}});
      {{/expectations}}
    });
    {{/methods}}
  });
  {{/hasMethods}}

  {{#hasEvents}}
  describe('Events 测试', () => {
    {{#events}}
    it('{{trigger}} 时触发 {{name}} 事件', () => {
      {{#triggerAction}}
      {{triggerAction}}
      {{/triggerAction}}
      expect(wrapper.emitted('{{name}}')).toBeTruthy();
      {{#hasPayload}}
      expect(wrapper.emitted('{{name}}')[0][0]).toEqual({{expectedPayload}});
      {{/hasPayload}}
    });
    {{/events}}
  });
  {{/hasEvents}}

  {{#hasSlots}}
  describe('Slots 测试', () => {
    {{#slots}}
    it('能够正确渲染 {{name}} 插槽内容', () => {
      const wrapperWithSlot = shallowMount({{ComponentName}}, {
        {{#hasProps}}
        propsData: defaultProps,
        {{/hasProps}}
        slots: {
          {{name}}: '<div class="test-{{name}}">测试{{name}}内容</div>'
        }
      });
      expect(wrapperWithSlot.find('.test-{{name}}').text()).toBe('测试{{name}}内容');
      wrapperWithSlot.destroy();
    });
    {{/slots}}
  });
  {{/hasSlots}}
});
