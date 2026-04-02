import React, {useState} from 'react';
import {Box, Text, useInput} from 'ink';

const Counter: React.FC = () => {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  useInput((input) => {
    if (input === '+' || input === '=') {
      setCount(prev => prev + step);
    }

    if (input === '-' || input === '_') {
      setCount(prev => prev - step);
    }

    if (input === 'r' || input === 'R') {
      setCount(0);
    }

    if (input === '[') {
      setStep(prev => Math.max(1, prev - 1));
    }

    if (input === ']') {
      setStep(prev => Math.min(10, prev + 1));
    }
  });

  const getCountColor = () => {
    if (count > 0) return 'green';
    if (count < 0) return 'red';
    return 'yellow';
  };

  const getBar = () => {
    const barLength = Math.min(Math.abs(count), 20);
    const bar = '█'.repeat(barLength);
    return bar;
  };

  return (
    <Box flexDirection="column">
      <Box marginBottom={1}>
        <Text bold color="cyan">
          📊 计数器演示
        </Text>
      </Box>

      <Box marginBottom={1}>
        <Text>
          步长值: <Text bold color="magenta">{step}</Text>
          <Text dimColor> (使用 [ / ] 调整步长 1-10)</Text>
        </Text>
      </Box>

      <Box marginBottom={1} flexDirection="column">
        <Text>
          当前计数: <Text bold color={getCountColor()}>{count}</Text>
        </Text>
        {count !== 0 && (
          <Box marginTop={1}>
            <Text color={getCountColor()}>
              {count > 0 ? getBar() : getBar()}
            </Text>
          </Box>
        )}
      </Box>

      <Box marginBottom={1}>
        <Text dimColor>──────────────────────────────</Text>
      </Box>

      <Box marginBottom={1} flexDirection="column">
        <Text bold color="yellow">快捷键说明：</Text>
        <Text>  +/=  增加计数</Text>
        <Text>  -/_  减少计数</Text>
        <Text>  R    重置计数</Text>
        <Text>  [ ]  调整步长</Text>
      </Box>
    </Box>
  );
};

export default Counter;

