import { BotPlacePage } from '@/components/learning/bot-memerang/bot-pages';
import { gameMetadata } from '@/components/learning/tahun-2/game-page';
import { botPath } from '@/lib/learning/tahun-2';

export const metadata = gameMetadata('kongsi', botPath + '/dapur-bot');
export default function Page() { return <BotPlacePage id="kongsi" />; }
