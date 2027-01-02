export type CustomerCity = {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  labelOffset: [number, number];
  customers: string[];
};

// City-level locations supplied by the client; these are not campus coordinates.
export const customerCities: CustomerCity[] = [
  { id: 'lucknow', name: 'Lucknow', latitude: 26.85, longitude: 80.95, labelOffset: [103.16, -14.86], customers: ['CSIR-CDRI'] },
  { id: 'delhi', name: 'New Delhi', latitude: 28.61, longitude: 77.21, labelOffset: [70.41, -58.80], customers: ['Jamia Hamdard'] },
  { id: 'pilani', name: 'Pilani', latitude: 28.38, longitude: 75.61, labelOffset: [-45.27, -34.57], customers: ['CSIR-CEERI'] },
  { id: 'mumbai', name: 'Mumbai', latitude: 19.08, longitude: 72.88, labelOffset: [-37.38, -30.29], customers: ['IIT Bombay'] },
  { id: 'hyderabad', name: 'Hyderabad', latitude: 17.39, longitude: 78.49, labelOffset: [151.75, -24.40], customers: ['IIT Hyderabad', 'MGIT (Mahatma Gandhi Institute of Technology)'] },
  { id: 'pune', name: 'Pune', latitude: 18.52, longitude: 73.86, labelOffset: [76.53, -33.87], customers: ['C-MET'] },
  { id: 'bengaluru', name: 'Bengaluru', latitude: 12.97, longitude: 77.59, labelOffset: [-13.77, 15.11], customers: ['JNCASR', 'IISc', 'Apple', 'Foxconn'] },
  { id: 'kalpakkam', name: 'Kalpakkam', latitude: 12.56, longitude: 80.17, labelOffset: [131.82, 19.58], customers: ['IGCAR'] },
  { id: 'kochi', name: 'Kochi', latitude: 9.93, longitude: 76.27, labelOffset: [-32.90, 43.65], customers: ['CUSAT'] },
  { id: 'goa', name: 'Goa', latitude: 15.39, longitude: 73.88, labelOffset: [-52.58, -12.40], customers: ['BITS Biocynth Foundation, Goa Campus'] },
];

// Simplified geographic outline from world.geo.json (Natural Earth-derived data).
// https://github.com/johan/world.geo.json/blob/master/countries/IND.geo.json
export const indiaOutline = "M179.9,41.1 L196.3,60.3 L194.7,73.7 L200.8,82.1 L200.3,90.5 L189.4,88.3 L193.6,106.3 L208.6,116.7 L229.7,128.2 L220.0,135.6 L214.1,151.0 L228.9,157.2 L243.2,165.2 L263.0,174.4 L283.9,176.5 L292.6,184.9 L304.4,186.5 L322.7,190.3 L335.3,190.0 L337.1,183.5 L335.1,173.1 L336.2,166.0 L345.5,162.6 L346.8,175.5 L347.1,178.8 L360.9,185.0 L370.5,182.4 L383.3,183.5 L395.7,183.1 L396.8,173.0 L390.6,167.7 L402.8,165.7 L416.7,153.5 L434.2,143.1 L447.0,147.1 L457.8,140.2 L464.9,150.4 L459.8,157.3 L476.2,159.7 L477.3,165.9 L472.0,168.9 L473.2,179.0 L462.4,176.1 L442.7,187.4 L443.2,196.8 L434.8,210.5 L434.0,218.5 L427.2,232.0 L415.3,228.3 L414.8,245.3 L411.3,250.9 L412.9,257.8 L405.4,261.7 L397.4,235.7 L393.2,235.8 L390.7,246.2 L382.4,237.7 L387.1,228.4 L393.9,227.5 L400.9,213.6 L392.2,210.8 L378.1,211.0 L363.6,208.8 L362.3,197.4 L355.0,196.6 L343.0,189.5 L337.6,200.6 L348.6,209.3 L339.1,215.4 L335.7,221.4 L345.0,225.8 L342.5,235.6 L347.7,248.0 L350.1,261.5 L347.9,267.5 L337.6,267.3 L318.8,270.7 L319.7,283.0 L311.6,292.7 L289.7,303.8 L272.7,323.0 L261.3,333.4 L246.1,344.1 L246.1,351.7 L238.5,355.7 L224.8,361.6 L217.7,362.5 L213.2,375.0 L216.3,396.3 L217.2,409.9 L210.7,425.5 L210.6,453.3 L202.8,454.1 L195.9,466.6 L200.5,472.0 L186.6,476.7 L181.5,487.9 L175.4,492.6 L161.0,477.3 L154.0,454.3 L148.1,437.7 L142.8,430.0 L134.7,414.2 L131.0,393.7 L128.3,383.5 L114.5,361.0 L108.2,329.2 L103.7,308.2 L103.7,288.3 L100.8,273.0 L78.7,282.8 L68.0,280.8 L48.1,260.9 L55.4,255.0 L50.9,248.6 L33.1,234.7 L43.2,223.7 L76.7,223.8 L73.6,209.7 L65.1,201.4 L63.4,188.7 L53.4,181.4 L70.2,164.2 L87.8,165.4 L103.7,148.2 L113.2,131.6 L128.0,115.1 L127.8,103.4 L140.7,94.0 L128.5,85.9 L123.2,74.8 L117.8,60.4 L125.3,53.3 L148.3,57.3 L165.3,54.9 L179.9,41.1 Z";
export function mapPoint(city: CustomerCity) {
  return { x: (city.longitude - 66) * 15.2, y: (38 - city.latitude) * 16.4 };
}
