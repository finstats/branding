// The mockups page, drawn into #site once FinUI's stylesheets are in.

import '../site/as-react';
import { start } from '../site/shell';
import { Mockups } from './mockups';

start(() => <Mockups />, 'The mockups could not start');
