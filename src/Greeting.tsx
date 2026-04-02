import React, {useEffect, useState} from 'react';
import {Box, Text} from 'ink';

const Greeting: React.FC = () => {
  const [time, setTime] = useState(new Date());
  const [dots, setDots] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const dotTimer = setInterval(() => {
      setDots(prev => (prev.length >= 3 ? '' : prev + '.'));
    }, 500);

    return () => clearInterval(dotTimer);
  }, []);

  const hour = time.getHours();
  let greeting = '';
  let emoji = '';

  if (hour >= 5 && hour < 12) {
    greeting = '早上好';
    emoji = '🌅';
  } else if (hour >= 12 && hour < 14) {
    greeting = '中午好';
    emoji = '☀️';
  } else if (hour >= 14 && hour < 18) {
    greeting = '下午好';
    emoji = '🌤️';
  } else if (hour >= 18 && hour < 22) {
    greeting = '晚上好';
    emoji = '🌙';
  } else {
    greeting = '夜深了';
    emoji = '🌟';
  }

  return (
    <Box flexDirection="column">
      <Box marginBottom={1}>
        <Text bold color="yellow">
          {emoji} {greeting}！欢迎来到 React Ink Demo
        </Text>
      </Box>

      <Box marginBottom={1}>
        <Text>
          当前时间: <Text color="green">{time.toLocaleString('zh-CN')}</Text>
        </Text>
      </Box>

      <Box marginBottom={1}>
        <Text dimColor>
          这是一个使用 React Ink 构建的命令行界面演示程序{dots}
        </Text>
      </Box>

      <Box marginBottom={1}>
        <Text>
          <Text bold color="magenta">React Ink</Text> 让你可以使用 React 组件来构建命令行应用！
        </Text>
      </Box>

      <Box flexDirection="column" marginTop={1}>
        <Text bold color="cyan">功能特性：</Text>
        <Text>  • 响应式组件更新</Text>
        <Text>  • 键盘交互支持</Text>
        <Text>  • 灵活的布局系统</Text>
        <Text>  • 丰富的样式选项</Text>
      </Box>
    </Box>
  );
};

export default Greeting;

