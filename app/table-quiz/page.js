'use client';

import React from 'react';
import { Table, Button, message } from 'antd';

// Data source minimal 15 siswa
const dataSource = Array.from({ length: 15 }, (_, i) => ({
  key: i + 1,
  name: `Student ${i + 1}`,
  class: `Class ${((i % 3) + 1)}`,
  score: Math.floor(Math.random() * 101), // 0 - 100
}));

export default function TableQuiz() {
  const handleView = (record) => {
    message.info(`${record.name} - Score: ${record.score}`);
  };

  const columns = [
    {
      title: 'Student Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Class',
      dataIndex: 'class',
      key: 'class',
    },
    {
      title: 'Score',
      dataIndex: 'score',
      key: 'score',
      sorter: (a, b) => a.score - b.score,
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Button type="primary" onClick={() => handleView(record)}>
          View
        </Button>
      ),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      <h1 style={{ marginBottom: 16 }}>Table Quiz</h1>
      <Table
        columns={columns}
        dataSource={dataSource}
        pagination={{ pageSize: 5 }}
        bordered
      />
    </div>
  );
}
