// Real watch photographs (Pexels, free licence, no readable third-party brand),
// referenced by CDN URL because binary photos cannot be snapshot-pushed to GitHub.
const pool = [
  "https://images.pexels.com/photos/8421804/pexels-photo-8421804.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/28390683/pexels-photo-28390683.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/5951322/pexels-photo-5951322.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/28390781/pexels-photo-28390781.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/19810831/pexels-photo-19810831.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/18271276/pexels-photo-18271276.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/8421804/pexels-photo-8421804.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/13009437/pexels-photo-13009437.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/13441414/pexels-photo-13441414.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/5058216/pexels-photo-5058216.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/14525782/pexels-photo-14525782.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/8347582/pexels-photo-8347582.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/10419336/pexels-photo-10419336.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/10557834/pexels-photo-10557834.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/20155790/pexels-photo-20155790.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/10557834/pexels-photo-10557834.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/5951322/pexels-photo-5951322.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/13441414/pexels-photo-13441414.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/5058216/pexels-photo-5058216.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/19810831/pexels-photo-19810831.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/8421804/pexels-photo-8421804.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/14525782/pexels-photo-14525782.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/5951322/pexels-photo-5951322.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/11786030/pexels-photo-11786030.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/18271276/pexels-photo-18271276.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/8347582/pexels-photo-8347582.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/8347582/pexels-photo-8347582.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/8421804/pexels-photo-8421804.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/10345984/pexels-photo-10345984.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/29268628/pexels-photo-29268628.jpeg?auto=compress&cs=tinysrgb&w=1200"
];

const slots = {
  "193": "https://images.pexels.com/photos/8421804/pexels-photo-8421804.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "194": "https://images.pexels.com/photos/28390781/pexels-photo-28390781.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "195": "https://images.pexels.com/photos/28390683/pexels-photo-28390683.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "196": "https://images.pexels.com/photos/19810831/pexels-photo-19810831.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "197": "https://images.pexels.com/photos/10557834/pexels-photo-10557834.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "198": "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "199": "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "200": "https://images.pexels.com/photos/18271276/pexels-photo-18271276.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "201": "https://images.pexels.com/photos/5058216/pexels-photo-5058216.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "202": "https://images.pexels.com/photos/29268628/pexels-photo-29268628.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "203": "https://images.pexels.com/photos/5951322/pexels-photo-5951322.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "204": "https://images.pexels.com/photos/18271276/pexels-photo-18271276.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "205": "https://images.pexels.com/photos/8421804/pexels-photo-8421804.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "206": "https://images.pexels.com/photos/10557834/pexels-photo-10557834.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "207": "https://images.pexels.com/photos/13441414/pexels-photo-13441414.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "208": "https://images.pexels.com/photos/13009437/pexels-photo-13009437.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "209": "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "210": "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "211": "https://images.pexels.com/photos/13441414/pexels-photo-13441414.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "212": "https://images.pexels.com/photos/20155790/pexels-photo-20155790.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "213": "https://images.pexels.com/photos/14525782/pexels-photo-14525782.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "214": "https://images.pexels.com/photos/19810831/pexels-photo-19810831.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "215": "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "216": "https://images.pexels.com/photos/5951322/pexels-photo-5951322.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "217": "https://images.pexels.com/photos/8421804/pexels-photo-8421804.jpeg?auto=compress&cs=tinysrgb&w=1200"
};

export function localWatchImage(id = 0, offset = 0) {
  const key = Number(id || 0) + Number(offset || 0);
  if (slots[key]) return slots[key];
  const index = Math.abs(key) % pool.length;
  return pool[index];
}
