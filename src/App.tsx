import React, {useState} from 'react';
import {Box, Text, useApp, useInput} from 'ink';
import Counter from './Counter.js';
import Greeting from './Greeting.js';
import TodoList from './TodoList.js';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const { exit } = useApp();

  const tabs = ['欢迎', '计数器', '待办事项'];

  useInput((input, key) => {
    if (input === 'q' || input === 'Q') {
      exit();
    }

    if (key.leftArrow) {
      setActiveTab(prev => (prev > 0 ? prev - 1 : tabs.length - 1));
    }

    if (key.rightArrow) {
      setActiveTab(prev => (prev < tabs.length - 1 ? prev + 1 : 0));
    }

    if (input >= '1' && input <= '3') {
      const tabIndex = parseInt(input) - 1;
      if (tabIndex < tabs.length) {
        setActiveTab(tabIndex);
      }
    }
  });

  return (
    <Box flexDirection="column" padding={1}>
      {/* 标题 */}
      <Box marginBottom={1}>
        <Text bold color="cyan">
          ╔══════════════════════════════════════╗
        </Text>
      </Box>
      <Box marginBottom={1}>
        <Text bold color="cyan">
          ║     React Ink CLI Demo Application  ║
        </Text>
      </Box>
      <Box marginBottom={1}>
        <Text bold color="cyan">
          ╚══════════════════════════════════════╝
        </Text>
      </Box>

      {/* 标签栏 */}
      <Box marginBottom={1}>
        {tabs.map((tab, index) => (
          <Box key={index} marginRight={2}>
            <Text
              bold={activeTab === index}
              color={activeTab === index ? 'green' : 'gray'}
              inverse={activeTab === index}
            >
              {` [${index + 1}] ${tab} `}
            </Text>
          </Box>
        ))}
      </Box>

      {/* 内容区域 */}
      <Box
        borderStyle="round"
        borderColor="blue"
        padding={1}
        flexDirection="column"
      >
        {activeTab === 0 && <Greeting />}
        {activeTab === 1 && <Counter />}
        {activeTab === 2 && <TodoList />}
      </Box>

      {/* 操作提示 */}
      <Box marginTop={1}>
        <Text dimColor>
          操作: ←/→ 切换标签 | 1-3 选择标签 | Q 退出
        </Text>
      </Box>
    </Box>
  );
};

export default App;

