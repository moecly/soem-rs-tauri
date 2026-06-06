import { Tag } from 'antd';
import { ALState } from '../../types/ethercat';
import { getAlStateColor } from '../../utils/colors';

export default function SlaveStateTag({ state }: { state: ALState }) {
  return <Tag color={getAlStateColor(state)}>{state}</Tag>;
}
