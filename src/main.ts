import './styles/base.css';
import './styles/book.css';
import './styles/pieces.css';
import './styles/spreads.css';
import { buildBook } from './book/book';
import { startNavigation } from './book/navigation';
import { coverSpread } from './book/spreads/cover';
import { storySpread } from './book/spreads/story';
import { teachersSpread } from './book/spreads/teachers';
import { daySpread } from './book/spreads/day';
import { albumSpread } from './book/spreads/album';

const chapters = [storySpread(), teachersSpread(), daySpread(), albumSpread()];
const spreads = [coverSpread(chapters), ...chapters];

const parts = buildBook(spreads);
document.body.append(parts.root);
startNavigation(parts, spreads);
