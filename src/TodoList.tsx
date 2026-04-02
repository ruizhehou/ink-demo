import React, {useState} from 'react';
import {Box, Text, useInput} from 'ink';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

const TodoList: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: '学习 React Ink 基础', completed: true },
    { id: 2, text: '构建 CLI 应用', completed: false },
    { id: 3, text: '添加交互功能', completed: false },
  ]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [inputMode, setInputMode] = useState(false);
  const [inputText, setInputText] = useState('');

  useInput((input, key) => {
    if (inputMode) {
      if (key.return) {
        if (inputText.trim()) {
          setTodos(prev => [
            ...prev,
            {
              id: Date.now(),
              text: inputText.trim(),
              completed: false,
            },
          ]);
        }
        setInputText('');
        setInputMode(false);
      } else if (key.escape) {
        setInputText('');
        setInputMode(false);
      } else if (key.backspace || key.delete) {
        setInputText(prev => prev.slice(0, -1));
      } else {
        setInputText(prev => prev + input);
      }
      return;
    }

    if (key.upArrow) {
      setSelectedIndex(prev => (prev > 0 ? prev - 1 : todos.length - 1));
    }

    if (key.downArrow) {
      setSelectedIndex(prev => (prev < todos.length - 1 ? prev + 1 : 0));
    }

    if (input === ' ' || key.return) {
      setTodos(prev =>
        prev.map((todo, index) =>
          index === selectedIndex
            ? { ...todo, completed: !todo.completed }
            : todo
        )
      );
    }

    if (input === 'a' || input === 'A') {
      setInputMode(true);
    }

    if (input === 'd' || input === 'D') {
      if (todos.length > 0) {
        setTodos(prev => prev.filter((_, index) => index !== selectedIndex));
        setSelectedIndex(prev => Math.min(prev, todos.length - 2));
      }
    }
  });

  const completedCount = todos.filter(t => t.completed).length;

  return (
    <Box flexDirection="column">
      <Box marginBottom={1}>
        <Text bold color="cyan">
          ✅ 待办事项列表
        </Text>
      </Box>

      {inputMode ? (
        <Box marginBottom={1}>
          <Text>
            新任务: <Text color="green">{inputText}</Text>
            <Text backgroundColor="white" color="black"> </Text>
          </Text>
        </Box>
      ) : (
        <>
          {todos.map((todo, index) => (
            <Box key={todo.id} marginBottom={1}>
              <Text
                bold={index === selectedIndex}
                color={index === selectedIndex ? 'yellow' : 'white'}
              >
                {index === selectedIndex ? '▶ ' : '  '}
                [{todo.completed ? '✓' : ' '}] {todo.text}
              </Text>
            </Box>
          ))}

          {todos.length === 0 && (
            <Box marginBottom={1}>
              <Text dimColor>暂无待办事项，按 A 添加新任务</Text>
            </Box>
          )}
        </>
      )}

      <Box marginBottom={1}>
        <Text dimColor>──────────────────────────────</Text>
      </Box>

      <Box marginBottom={1}>
        <Text>
          进度: <Text bold color="green">{completedCount}</Text>
          <Text> / {todos.length} 已完成</Text>
        </Text>
      </Box>

      <Box marginBottom={1} flexDirection="column">
        <Text bold color="yellow">快捷键说明：</Text>
        <Text>  ↑/↓  选择任务</Text>
        <Text>  空格  切换完成状态</Text>
        <Text>  A    添加新任务</Text>
        <Text>  D    删除选中任务</Text>
      </Box>
    </Box>
  );
};

export default TodoList;

