import { useLocation } from 'react-router-dom';

export default function useCurrentPath(): string {
  const location = useLocation();
  return location.pathname;
}
