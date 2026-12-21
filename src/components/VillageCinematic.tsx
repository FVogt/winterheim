import { publicUrl } from '../assets/publicUrl';
import './village-cinematic.css';

export function VillageCinematic({ midnight = false }: { midnight?: boolean }) {
  return (
    <div
      className={`village-cinematic village-cinematic--${midnight ? 'midnight' : 'arrival'}`}
      aria-hidden="true"
    >
      <img src={publicUrl('scenes/village-square.png')} alt="" draggable={false} />
      <span className="village-cinematic__time">{midnight ? '00:00' : '23:59'}</span>
    </div>
  );
}
