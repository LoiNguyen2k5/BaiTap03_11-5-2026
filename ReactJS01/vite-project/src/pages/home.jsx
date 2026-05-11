import React from 'react';
// 1. Nhớ import thêm cái icon CrownOutlined này vào
import { CrownOutlined } from '@ant-design/icons';
import { Result } from 'antd';

const HomePage = () => {
    return (
        <div style={{ padding: 20 }}>
            <Result
                // 2. Thêm dòng icon này vào thay vì dùng status="success"
                icon={<CrownOutlined />} 
                title="JSON Web Token (React/Node.JS) - iotstar.vn"
            />
        </div>
    )
}
export default HomePage;