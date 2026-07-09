import './Menu.css';

interface MenuItem {
  name: string;
  price: string;
  type: 'veg' | 'non-veg';
  spicy?: boolean;
}

interface MenuCategory {
  title: string;
  items: MenuItem[];
}

const menuData: MenuCategory[] = [
  {
    title: 'Noodles & Rice',
    items: [
      { name: 'Singapore Style Noodles', price: '₹140', type: 'veg', spicy: true },
      { name: 'Paneer Noodles', price: '₹150', type: 'veg' },
      { name: 'Veg Noodles', price: '₹120', type: 'veg' },
      { name: 'Singapore Style Rice', price: '₹140', type: 'veg', spicy: true },
      { name: 'Paneer Fried Rice', price: '₹150', type: 'veg' },
    ]
  },
  {
    title: 'Chinese Starters',
    items: [
      { name: 'Spring Roll', price: '₹90', type: 'veg' },
      { name: 'Chilli Paneer Dry', price: '₹180', type: 'veg', spicy: true },
      { name: 'Veg Manchurian Dry', price: '₹140', type: 'veg' },
      { name: 'Crispy Corn', price: '₹160', type: 'veg' },
    ]
  },
  {
    title: 'Momos & Rolls',
    items: [
      { name: 'Veg Fried Momo (8 Pcs)', price: '₹80', type: 'veg' },
      { name: 'Paneer Steam Momo (8 Pcs)', price: '₹100', type: 'veg' },
      { name: 'Paneer Roll', price: '₹90', type: 'veg' },
      { name: 'Soya Chaap Roll', price: '₹90', type: 'veg' },
    ]
  },
  {
    title: 'Indian Main Course',
    items: [
      { name: 'Matar Paneer', price: '₹180', type: 'veg' },
      { name: 'Kadhai Paneer', price: '₹220', type: 'veg', spicy: true },
      { name: 'Shahi Paneer', price: '₹240', type: 'veg' },
      { name: 'Paneer Butter Masala', price: '₹240', type: 'veg' },
    ]
  },
  {
    title: 'Combos',
    items: [
      { name: 'Chilli Paneer + Veg Fried Rice', price: '₹180', type: 'veg' },
      { name: 'Veg Manchurian + Veg Noodles', price: '₹160', type: 'veg' },
      { name: 'Paneer Butter Masala + 2 Baby Naan', price: '₹160', type: 'veg' },
    ]
  }
];

export default function Menu() {
  return (
    <section id="menu" className="section menu-section">
      <div className="container">
        <div className="menu-header text-center">
          <h2>Our Menu</h2>
          <p className="menu-subtitle">Explore our wide variety of authentic Indian & Chinese dishes.</p>
        </div>
        
        <div className="menu-grid">
          {menuData.map((category, index) => (
            <div key={index} className="menu-category">
              <h3 className="category-title">{category.title}</h3>
              <div className="menu-items">
                {category.items.map((item, i) => (
                  <div key={i} className="menu-item">
                    <div className="item-details">
                      <div className="item-title-row">
                        <span className={`type-icon ${item.type}`}></span>
                        <h4 className="item-name">{item.name}</h4>
                        {item.spicy && <span className="badge badge-spicy">Spicy</span>}
                      </div>
                    </div>
                    <div className="item-price">{item.price}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
