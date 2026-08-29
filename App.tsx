import React, {useMemo, useState} from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {doctors, products, records} from './src/data/fixtures';
import type {Doctor, Product} from './src/types';

type Tab = 'Consult' | 'Shop' | 'Records';

const money = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

function App(): React.JSX.Element {
  const [tab, setTab] = useState<Tab>('Consult');
  const [query, setQuery] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [booked, setBooked] = useState(false);
  const filteredDoctors = useMemo(
    () =>
      doctors.filter(item =>
        item.name.toLowerCase().includes(query.toLowerCase()),
      ),
    [query],
  );
  const filteredProducts = useMemo(
    () =>
      products.filter(item =>
        item.name.toLowerCase().includes(query.toLowerCase()),
      ),
    [query],
  );

  const addToCart = (product: Product) =>
    setCart(current => ({
      ...current,
      [product.id]: (current[product.id] || 0) + 1,
    }));
  const cartCount = Object.values(cart).reduce((sum, count) => sum + count, 0);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={styles.safe.backgroundColor}
      />
      <ScrollView
        contentContainerStyle={styles.screen}
        showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>amrutam</Text>
            <Text style={styles.tagline}>Care that feels like home</Text>
          </View>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>AR</Text>
          </View>
        </View>

        <View style={styles.tabBar}>
          {(['Consult', 'Shop', 'Records'] as Tab[]).map(item => (
            <TouchableOpacity
              key={item}
              accessibilityRole="tab"
              accessibilityState={{selected: tab === item}}
              onPress={() => {
                setTab(item);
                setQuery('');
              }}
              style={[styles.tab, tab === item && styles.activeTab]}>
              <Text
                style={[styles.tabText, tab === item && styles.activeTabText]}>
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {tab === 'Consult' && (
          <Consultation
            query={query}
            setQuery={setQuery}
            doctors={filteredDoctors}
            selected={selectedDoctor}
            setSelected={setSelectedDoctor}
            booked={booked}
            setBooked={setBooked}
          />
        )}
        {tab === 'Shop' && (
          <Shop
            query={query}
            setQuery={setQuery}
            products={filteredProducts}
            addToCart={addToCart}
            cartCount={cartCount}
          />
        )}
        {tab === 'Records' && <Records query={query} setQuery={setQuery} />}
      </ScrollView>
    </SafeAreaView>
  );
}

function Search({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (text: string) => void;
  placeholder: string;
}) {
  return (
    <View style={styles.search}>
      <Text style={styles.searchIcon}>⌕</Text>
      <TextInput
        accessibilityLabel={placeholder}
        placeholder={placeholder}
        placeholderTextColor="#8B948A"
        value={value}
        onChangeText={onChange}
        style={styles.searchInput}
      />
    </View>
  );
}

function Consultation({
  query,
  setQuery,
  doctors: visibleDoctors,
  selected,
  setSelected,
  booked,
  setBooked,
}: {
  query: string;
  setQuery: (text: string) => void;
  doctors: Doctor[];
  selected: Doctor | null;
  setSelected: (doctor: Doctor | null) => void;
  booked: boolean;
  setBooked: (booked: boolean) => void;
}) {
  if (selected) {
    return (
      <View>
        <TouchableOpacity onPress={() => setSelected(null)}>
          <Text style={styles.back}>‹ Back to doctors</Text>
        </TouchableOpacity>
        <Text style={styles.eyebrow}>AYURVEDIC CONSULTATION</Text>
        <Text style={styles.detailTitle}>{selected.name}</Text>
        <Text style={styles.detailSubtitle}>
          {selected.specialty} · {selected.experience} experience
        </Text>
        <View style={styles.detailCard}>
          <Text style={styles.doctorEmoji}>{selected.emoji}</Text>
          <Text style={styles.detailCopy}>
            A gentle, personalised consultation for your whole body and mind.
            Share your concerns and receive a practical wellness plan.
          </Text>
          <Text style={styles.sectionTitle}>Choose a time</Text>
          <View style={styles.slots}>
            {selected.slots.map(slot => (
              <TouchableOpacity
                key={slot}
                style={styles.slot}
                onPress={() => setBooked(true)}>
                <Text style={styles.slotText}>{slot}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        {booked && (
          <View style={styles.success}>
            <Text style={styles.successTitle}>Consultation confirmed</Text>
            <Text style={styles.successCopy}>
              Tomorrow · 10:30 AM with {selected.name}
            </Text>
            <TouchableOpacity onPress={() => setBooked(false)}>
              <Text style={styles.cancel}>Cancel booking</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  }
  return (
    <View>
      <View style={styles.hero}>
        <Text style={styles.heroKicker}>YOUR WELLNESS, YOUR WAY</Text>
        <Text style={styles.heroTitle}>Meet your Ayurvedic guide.</Text>
        <Text style={styles.heroCopy}>
          Expert care rooted in centuries of wisdom, tailored for today.
        </Text>
        <TouchableOpacity style={styles.primary}>
          <Text style={styles.primaryText}>Start a consultation</Text>
        </TouchableOpacity>
      </View>
      <Search
        value={query}
        onChange={setQuery}
        placeholder="Search doctors or specialties"
      />
      <View style={styles.row}>
        <Text style={styles.sectionTitle}>Recommended for you</Text>
        <Text style={styles.link}>View all</Text>
      </View>
      {visibleDoctors.map(doctor => (
        <TouchableOpacity
          key={doctor.id}
          style={styles.doctorCard}
          onPress={() => setSelected(doctor)}>
          <View style={styles.doctorImage}>
            <Text style={styles.doctorEmoji}>{doctor.emoji}</Text>
          </View>
          <View style={styles.flex}>
            <Text style={styles.cardTitle}>{doctor.name}</Text>
            <Text style={styles.muted}>{doctor.specialty}</Text>
            <Text style={styles.meta}>
              ★ {doctor.rating} · {doctor.experience}
            </Text>
            <View style={styles.nextSlot}>
              <Text style={styles.nextSlotText}>
                Next available: {doctor.slots[0]}
              </Text>
            </View>
          </View>
          <Text style={styles.chevron}>›</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

function Shop({
  query,
  setQuery,
  products: visibleProducts,
  addToCart,
  cartCount,
}: {
  query: string;
  setQuery: (value: string) => void;
  products: Product[];
  addToCart: (product: Product) => void;
  cartCount: number;
}) {
  return (
    <View>
      <View style={styles.shopHeading}>
        <View>
          <Text style={styles.eyebrow}>NATURE'S PHARMACY</Text>
          <Text style={styles.detailTitle}>Daily rituals, delivered.</Text>
        </View>
        <View style={styles.cart}>
          <Text>Bag {cartCount ? `(${cartCount})` : ''}</Text>
        </View>
      </View>
      <Search
        value={query}
        onChange={setQuery}
        placeholder="Search remedies, herbs & more"
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chips}>
        {['All', 'Immunity', 'Hair care', 'Digestion'].map((item, index) => (
          <View
            key={item}
            style={[styles.chip, index === 0 && styles.chipActive]}>
            <Text
              style={[styles.chipText, index === 0 && styles.chipTextActive]}>
              {item}
            </Text>
          </View>
        ))}
      </ScrollView>
      <Text style={styles.sectionTitle}>Essentials for you</Text>
      <View style={styles.productGrid}>
        {visibleProducts.map(product => (
          <View key={product.id} style={styles.productCard}>
            <View
              style={[styles.productImage, {backgroundColor: product.color}]}>
              <Text style={styles.productEmoji}>{product.emoji}</Text>
              <Text style={styles.badge}>{product.badge}</Text>
            </View>
            <Text numberOfLines={1} style={styles.productName}>
              {product.name}
            </Text>
            <Text style={styles.muted}>{product.description}</Text>
            <View style={styles.productFooter}>
              <Text style={styles.price}>{money(product.price)}</Text>
              <TouchableOpacity
                accessibilityLabel={`Add ${product.name} to bag`}
                onPress={() => addToCart(product)}
                style={styles.add}>
                <Text style={styles.addText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

function Records({
  query,
  setQuery,
}: {
  query: string;
  setQuery: (value: string) => void;
}) {
  const visible = records.filter(record =>
    `${record.title} ${record.type}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  return (
    <View>
      <Text style={styles.eyebrow}>YOUR HEALTH JOURNEY</Text>
      <Text style={styles.detailTitle}>Health records</Text>
      <Text style={styles.detailCopy}>
        Everything in one private, organised place.
      </Text>
      <Search value={query} onChange={setQuery} placeholder="Search records" />
      <View style={styles.recordFilter}>
        <Text style={styles.filterText}>All records</Text>
        <Text style={styles.filterText}>Latest first ▾</Text>
      </View>
      <Text style={styles.month}>AUGUST 2026</Text>
      {visible.map(record => (
        <View key={record.id} style={styles.record}>
          <View style={[styles.recordIcon, {backgroundColor: record.color}]}>
            <Text>{record.icon}</Text>
          </View>
          <View style={styles.flex}>
            <Text style={styles.cardTitle}>{record.title}</Text>
            <Text style={styles.muted}>
              {record.type} · {record.date}
            </Text>
            <View style={styles.tag}>
              <Text style={styles.tagText}>{record.tag}</Text>
            </View>
          </View>
          <Text style={styles.chevron}>›</Text>
        </View>
      ))}
      <Text style={styles.month}>JULY 2026</Text>
      <View style={styles.timelineNote}>
        <Text style={styles.cardTitle}>Your timeline is secure</Text>
        <Text style={styles.muted}>
          Records are encrypted and available offline.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {flex: 1, backgroundColor: '#FBFAF5'},
  screen: {padding: 20, paddingBottom: 48},
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  brand: {
    fontSize: 27,
    fontWeight: '800',
    color: '#213B2D',
    letterSpacing: -1.2,
  },
  tagline: {fontSize: 11, color: '#748075', marginTop: 1},
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E1E9D6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {fontSize: 12, fontWeight: '700', color: '#36543F'},
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#EFEFE8',
    borderRadius: 14,
    padding: 4,
    marginBottom: 24,
  },
  tab: {flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: 10},
  activeTab: {backgroundColor: '#213B2D'},
  tabText: {color: '#737B72', fontSize: 13, fontWeight: '700'},
  activeTabText: {color: '#FFF'},
  hero: {
    backgroundColor: '#DDEAD3',
    borderRadius: 24,
    padding: 22,
    marginBottom: 20,
  },
  heroKicker: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
    color: '#4B6C4E',
  },
  heroTitle: {
    fontSize: 30,
    lineHeight: 35,
    fontWeight: '800',
    color: '#213B2D',
    marginTop: 9,
    letterSpacing: -0.7,
  },
  heroCopy: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4B5A4C',
    marginTop: 8,
    maxWidth: 270,
  },
  primary: {
    alignSelf: 'flex-start',
    backgroundColor: '#213B2D',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 11,
    marginTop: 18,
  },
  primaryText: {color: 'white', fontWeight: '700', fontSize: 13},
  search: {
    height: 48,
    borderWidth: 1,
    borderColor: '#E2E3DB',
    backgroundColor: '#FFF',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    marginBottom: 20,
  },
  searchIcon: {fontSize: 26, color: '#607062', marginRight: 8},
  searchInput: {flex: 1, fontSize: 14, color: '#293B2D'},
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {fontSize: 17, fontWeight: '800', color: '#263B2C'},
  link: {fontSize: 12, fontWeight: '700', color: '#4F7959'},
  doctorCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 13,
    backgroundColor: '#FFF',
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#EBECE6',
  },
  doctorImage: {
    width: 66,
    height: 76,
    borderRadius: 13,
    backgroundColor: '#F1E3CD',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },
  doctorEmoji: {fontSize: 36},
  flex: {flex: 1},
  cardTitle: {fontSize: 15, fontWeight: '800', color: '#243A2A'},
  muted: {fontSize: 12, color: '#768078', marginTop: 3},
  meta: {fontSize: 11, color: '#667A67', marginTop: 7},
  nextSlot: {
    alignSelf: 'flex-start',
    backgroundColor: '#EDF4E8',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 5,
    marginTop: 8,
  },
  nextSlotText: {fontSize: 10, color: '#436849', fontWeight: '700'},
  chevron: {fontSize: 25, color: '#9AA39A', paddingLeft: 7},
  back: {fontSize: 14, fontWeight: '700', color: '#406747', marginBottom: 23},
  eyebrow: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.4,
    color: '#608061',
    marginBottom: 8,
  },
  detailTitle: {
    fontSize: 29,
    lineHeight: 35,
    fontWeight: '800',
    letterSpacing: -0.7,
    color: '#213B2D',
  },
  detailSubtitle: {fontSize: 14, color: '#6B756B', marginTop: 7},
  detailCard: {
    backgroundColor: '#FFF',
    padding: 20,
    marginTop: 22,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#EBECE6',
  },
  detailCopy: {fontSize: 14, lineHeight: 21, color: '#566157', marginTop: 14},
  slots: {flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 13},
  slot: {
    borderWidth: 1,
    borderColor: '#BFD1B9',
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: 9,
  },
  slotText: {fontWeight: '700', color: '#315C39', fontSize: 12},
  success: {
    backgroundColor: '#DDEAD3',
    padding: 18,
    borderRadius: 15,
    marginTop: 15,
  },
  successTitle: {fontWeight: '800', fontSize: 16, color: '#27492E'},
  successCopy: {color: '#426047', marginTop: 5, fontSize: 13},
  cancel: {color: '#964343', fontWeight: '700', fontSize: 12, marginTop: 13},
  shopHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  cart: {
    backgroundColor: '#EAF1E4',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 9,
  },
  chips: {marginBottom: 22},
  chip: {
    borderWidth: 1,
    borderColor: '#DFE3DB',
    borderRadius: 18,
    paddingVertical: 8,
    paddingHorizontal: 14,
    marginRight: 8,
  },
  chipActive: {backgroundColor: '#213B2D', borderColor: '#213B2D'},
  chipText: {fontSize: 12, color: '#617063', fontWeight: '700'},
  chipTextActive: {color: 'white'},
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  productCard: {width: '48%', marginBottom: 21},
  productImage: {
    height: 150,
    borderRadius: 15,
    padding: 9,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  productEmoji: {fontSize: 55},
  badge: {
    position: 'absolute',
    top: 9,
    left: 9,
    backgroundColor: 'rgba(255,255,255,.85)',
    borderRadius: 4,
    paddingHorizontal: 5,
    paddingVertical: 3,
    fontSize: 8,
    fontWeight: '800',
    color: '#4A624C',
  },
  productName: {fontSize: 14, color: '#263B2C', fontWeight: '800'},
  productFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  price: {fontSize: 14, fontWeight: '800', color: '#263B2C'},
  add: {
    width: 29,
    height: 29,
    borderRadius: 15,
    backgroundColor: '#213B2D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addText: {fontSize: 20, lineHeight: 22, color: 'white'},
  recordFilter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#F0F1EA',
    borderRadius: 10,
    padding: 12,
    marginBottom: 24,
  },
  filterText: {fontSize: 12, fontWeight: '700', color: '#536155'},
  month: {
    fontSize: 11,
    color: '#7F897F',
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 10,
  },
  record: {
    backgroundColor: '#FFF',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderWidth: 1,
    borderColor: '#ECEDE7',
    borderRadius: 14,
    marginBottom: 10,
  },
  recordIcon: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    marginRight: 12,
  },
  tag: {
    alignSelf: 'flex-start',
    marginTop: 8,
    borderRadius: 6,
    backgroundColor: '#F2F3ED',
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  tagText: {fontSize: 10, color: '#617063'},
  timelineNote: {
    borderLeftWidth: 2,
    borderLeftColor: '#B5CCAE',
    paddingLeft: 13,
    paddingBottom: 8,
  },
});

export default App;
