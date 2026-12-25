import {AbsoluteFill, Still} from 'remotion';
import {YOUTUBE} from './types';

// Composition rỗng nền màu trời, để thử render.
const Trong = () => <AbsoluteFill style={{backgroundColor: '#97CED1'}} />;

export const Root = () => (
  <>
    <Still id="Trong" component={Trong} {...YOUTUBE} />
  </>
);
