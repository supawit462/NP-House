import { ArrowIcon } from './Icons.jsx';

// pill button with the arrow in its own circle
export default function Pill({ children, light, as: Tag = 'a', ...rest }) {
  return <Tag className={light ? 'pill light' : 'pill'} {...rest}><span>{children}</span><i><ArrowIcon size={16} /></i></Tag>;
}
