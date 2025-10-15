import { Categories, CategoriesProps } from '@/components/categories';
import { PlaceProps } from '@/components/place';
import { Places } from '@/components/places';
import { api } from '@/services/api';
import { useEffect, useState } from 'react';
import { Alert, Text, View } from 'react-native';
import MapView, { Callout, Marker } from 'react-native-maps';

import * as Location from 'expo-location';

import { colors, fontFamily } from '@/styles/theme';
import { router } from 'expo-router';

type MarketsProps = PlaceProps & {
  latitude: number;
  longitude: number;
};

const currentLocation = {
  latitude: -23.561187293883442,
  longitude: -46.656451388116594,
};

export default function Home() {
  const [categories, setCategories] = useState<CategoriesProps>([]);
  const [category, setCategory] = useState('');
  const [markets, setMarkets] = useState<MarketsProps[]>([]);
  const [currentUserLocation, setCurrentUserLocation] =
    useState<Location.LocationObjectCoords | null>();

  async function fetchCategories() {
    try {
      const { data } = await api.get('/categories');
      setCategories(data);
      setCategory(data[0].id);
    } catch (error) {
      Alert.alert('Categorias', 'Não foi possível carregar as categorias.');
    }
  }

  async function fetchMarkets() {
    try {
      if (!category) {
        return;
      }
      const { data } = await api.get('/markets/category/' + category);
      setMarkets(data);
    } catch (error) {
      Alert.alert('Locais', 'Não foi possível carregar os locais.');
    }
  }

  async function getCurrentLocation() {
    try {
      const { granted } = await Location.requestForegroundPermissionsAsync();

      if (granted) {
        const location = await Location.getCurrentPositionAsync();
        setCurrentUserLocation(location.coords);
      }
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getCurrentLocation();
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchMarkets();
  }, [category]);

  return (
    <View style={{ flex: 1, backgroundColor: '#CECECE' }}>
      <Categories
        data={categories}
        selected={category}
        onSelect={setCategory}
      />
      <MapView
        style={{ flex: 1 }}
        initialRegion={{
          latitude: currentUserLocation
            ? currentUserLocation.latitude
            : currentLocation.latitude,
          longitude: currentUserLocation
            ? currentUserLocation.longitude
            : currentLocation.longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
        region={{
          latitude: currentUserLocation
            ? currentUserLocation.latitude
            : currentLocation.latitude,
          longitude: currentUserLocation
            ? currentUserLocation.longitude
            : currentLocation.longitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        <Marker
          identifier="current"
          coordinate={{
            latitude: currentUserLocation
              ? currentUserLocation.latitude
              : currentLocation.latitude,
            longitude: currentUserLocation
              ? currentUserLocation.longitude
              : currentLocation.longitude,
          }}
          image={require('@/assets/location.png')}
        />

        {markets.map((market) => (
          <Marker
            key={market.id}
            identifier={market.id}
            coordinate={{
              latitude: market.latitude,
              longitude: market.longitude,
            }}
            image={require('@/assets/pin.png')}
          >
            <Callout
              onPress={() =>
                router.navigate({
                  pathname: '/market/[id]',
                  params: { id: market.id },
                })
              }
            >
              <View>
                <Text
                  style={{
                    fontSize: 14,
                    color: colors.gray[600],
                    fontFamily: fontFamily.medium,
                  }}
                >
                  {market.name}
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    color: colors.gray[600],
                    fontFamily: fontFamily.regular,
                  }}
                >
                  {market.address}
                </Text>
              </View>
            </Callout>
          </Marker>
        ))}
      </MapView>
      <Places data={markets} />
    </View>
  );
}
