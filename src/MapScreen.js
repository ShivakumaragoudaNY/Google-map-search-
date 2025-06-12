import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  ScrollView,
} from 'react-native';
import MapView, {Marker} from 'react-native-maps';

const places_of_interest = [
  {
    name: '18 Pence Lane - Docklands',
    category: 'Cafe',
    location: {
      address: '18 Pence Lane, Docklands, VIC 3008, Australia',
      latitude: -37.8215,
      longitude: 144.9465,
    },
  },
  {
    name: 'Daybreak Cafe | DBC Docklands',
    category: 'Cafe',
    location: {
      address: 'Shop 12, 90 Waterfront Way, Docklands, VIC 3008, Australia',
      latitude: -37.8136,
      longitude: 144.9388,
    },
  },
  {
    name: 'Cocobei',
    category: 'Cafe',
    location: {
      address: '417 Docklands Dr, Docklands, VIC 3008, Australia',
      latitude: -37.8125,
      longitude: 144.9423,
    },
  },
  {
    name: 'The Espressonist',
    category: 'Cafe',
    location: {
      address: '1/717 Bourke St, Docklands VIC 3008, Australia',
      latitude: -37.8189,
      longitude: 144.9525,
    },
  },
  {
    name: 'Code Black Coffee Melbourne Docklands',
    category: 'Cafe',
    location: {
      address: "110 Batman's Hill Dr, Docklands VIC 3008, Australia",
      latitude: -37.8195,
      longitude: 144.9535,
    },
  },
  {
    name: 'Victoria Harbour Medical Centre',
    category: 'Hospital',
    location: {
      address: '850 Collins St, Docklands VIC 3008, Australia',
      latitude: -37.8209,
      longitude: 144.9448,
    },
  },
  {
    name: 'The Royal Melbourne Hospital',
    category: 'Hospital',
    location: {
      address: '300 Grattan St, Parkville VIC 3050, Australia',
      latitude: -37.7989,
      longitude: 144.96327,
    },
  },
  {
    name: "St Vincent's Hospital Melbourne",
    category: 'Hospital',
    location: {
      address: '41 Victoria Parade, Fitzroy VIC 3065, Australia',
      latitude: -37.809,
      longitude: 144.972,
    },
  },
  {
    name: 'Peter MacCallum Cancer Centre',
    category: 'Hospital',
    location: {
      address: '305 Grattan St, Melbourne VIC 3000, Australia',
      latitude: -37.8,
      longitude: 144.9602,
    },
  },
  {
    name: 'The Royal Victorian Eye & Ear Hospital',
    category: 'Hospital',
    location: {
      address: '32 Gisborne St, East Melbourne VIC 3002, Australia',
      latitude: -37.8115,
      longitude: 144.975,
    },
  },
  {
    name: 'Wilson Parking - 800 Bourke St Car Park',
    category: 'Parking',
    location: {
      address: 'Enterprize Way, Docklands, VIC 3008, Australia',
      latitude: -37.8193,
      longitude: 144.9507,
    },
  },
  {
    name: 'Wilson Parking - 750 Collins St Car Park',
    category: 'Parking',
    location: {
      address: '750 Collins Street, Docklands, VIC 3008, Australia',
      latitude: -37.8195,
      longitude: 144.9548,
    },
  },
  {
    name: 'Secure Parking - 401 Docklands Drive Car Park',
    category: 'Parking',
    location: {
      address: '401 Docklands Drive, Docklands, VIC 3008, Australia',
      latitude: -37.8124,
      longitude: 144.9415,
    },
  },
  {
    name: 'The District Car Park - East',
    category: 'Parking',
    location: {
      address: '90 Waterfront Way, Docklands, VIC 3008, Australia',
      latitude: -37.8136,
      longitude: 144.9388,
    },
  },
  {
    name: 'South Wharf Retail Car Park',
    category: 'Parking',
    location: {
      address: '20 Convention Centre Pl, South Wharf VIC 3006, Australia',
      latitude: -37.8246,
      longitude: 144.9554,
    },
  },
  {
    name: 'BP',
    category: 'Petrol Station',
    location: {
      address: '717 Bourke St, Docklands VIC 3008, Australia',
      latitude: -37.818943,
      longitude: 144.950481,
    },
  },
  {
    name: 'BP CLARENDON (VIC)',
    category: 'Petrol Station',
    location: {
      address: '322 City Rd, South Melbourne VIC 3205, Australia',
      latitude: -37.8275,
      longitude: 144.9577,
    },
  },
  {
    name: 'Shell Coles Express',
    category: 'Petrol Station',
    location: {
      address: '441 City Rd, South Melbourne VIC 3205, Australia',
      latitude: -37.832,
      longitude: 144.956,
    },
  },
  {
    name: 'BP AA Carlton',
    category: 'Petrol Station',
    location: {
      address: '117 Elgin St, Carlton VIC 3053, Australia',
      latitude: -37.7977,
      longitude: 144.9708,
    },
  },
  {
    name: 'BP Port Melbourne',
    category: 'Petrol Station',
    location: {
      address: '422 Bay St, Port Melbourne VIC 3207, Australia',
      latitude: -37.8384,
      longitude: 144.9285,
    },
  },
];

const categories = ['All', 'Cafe', 'Hospital', 'Parking', 'Petrol Station'];

export default function MapScreen() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredPlaces =
    selectedCategory === 'All'
      ? places_of_interest
      : places_of_interest.filter(place => place.category === selectedCategory);

  return (
    <View style={styles.container}>
      {/* Category Filter Buttons */}
      <ScrollView
        horizontal
        contentContainerStyle={styles.filterContainer}
        showsHorizontalScrollIndicator={false}>
        {categories.map(category => (
          <TouchableOpacity
            key={category}
            style={[
              styles.filterButton,
              selectedCategory === category && styles.selectedButton,
            ]}
            onPress={() => setSelectedCategory(category)}>
            <Text
              style={[
                styles.filterText,
                selectedCategory === category && styles.selectedText,
              ]}>
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Map View */}
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: -37.8189,
          longitude: 144.9505,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}>
        {filteredPlaces.map((place, index) => (
          <Marker
            key={index}
            coordinate={{
              latitude: place.location.latitude,
              longitude: place.location.longitude,
            }}
            title={place.name}
            description={place.location.address}
          />
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    width: '100%',
    height: '100%',
  },
  filterContainer: {
    flexDirection: 'row',
    padding: 10,
    backgroundColor: '#fff',
  },
  filterButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#eee',
    borderRadius: 20,
    marginRight: 8,
  },
  selectedButton: {
    backgroundColor: '#4A90E2',
  },
  filterText: {
    fontSize: 14,
    color: '#333',
  },
  selectedText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  map: {
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height - 150,
  },
});
