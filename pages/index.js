import React from 'react';
import { Form, Input, Select, Button, message } from 'antd';

const { TextArea } = Input;
const { Option } = Select;

export default function ExtracurricularRegistrationForm() {
  const [form] = Form.useForm();

  const onFinish = (values) => {
    message.success('Registered successfully!');
    console.log('Registration Data:', values);
    form.resetFields();
  };

  return (
    <div style={{ maxWidth: 720, margin: '40px auto', padding: 24, background: '#f5f7fa', borderRadius: 8 }}>
      <h2 style={{ marginBottom: 16 }}>Extracurricular Registration</h2>

      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
      >
        <Form.Item
          name="studentName"
          label="Student Name"
          rules={[{ required: true, message: 'Please enter the student name' }]}
        >
          <Input placeholder="Enter student name" />
        </Form.Item>

        <Form.Item
          name="grade"
          label="Grade"
          rules={[{ required: true, message: 'Please select the grade' }]}
        >
          <Select placeholder="Select grade">
            <Option value="X">X</Option>
            <Option value="XI">XI</Option>
            <Option value="XII">XII</Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="activity"
          label="Extracurricular Activity"
          rules={[{ required: true, message: 'Please select an extracurricular activity' }]}
        >
          <Select placeholder="Select activity">
            <Option value="Basketball">Basketball</Option>
            <Option value="Futsal">Futsal</Option>
            <Option value="Music">Music</Option>
            <Option value="Flag Raising Team">Flag Raising Team</Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="reason"
          label="Reason for Joining"
          rules={[
            { required: true, message: 'Please provide a reason for joining' },
            { type: 'string', min: 10, messages: 'Reason must be at least 10 characters' },
          ]}
        >
          <TextArea rows={4} placeholder="Explain why you want to join (min 10 characters)" />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit">
            Register
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
}
