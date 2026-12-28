import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
dayjs.extend(utc);
dayjs.extend(timezone);
export const localTime = (iso: string, zone: string) => dayjs.utc(iso).tz(zone).format('HH:mm · DD/MM/YYYY');
