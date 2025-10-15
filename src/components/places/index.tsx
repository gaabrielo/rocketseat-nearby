import { Place, PlaceProps } from '@/components/place';
import BottomSheet, { BottomSheetFlatList } from '@gorhom/bottom-sheet';
import { useRef } from 'react';
import { Text, useWindowDimensions } from 'react-native';

import { router } from 'expo-router';
import { s } from './styles';

type Props = {
  data: PlaceProps[];
};

export function Places({ data }: Props) {
  const dimensions = useWindowDimensions();
  const bottomSheetRef = useRef<BottomSheet>(null);

  const snapPoints = {
    min: 278,
    max: dimensions.height - 128,
  };

  return (
    <BottomSheet
      ref={bottomSheetRef}
      enableOverDrag={false}
      snapPoints={[snapPoints.min, snapPoints.max]}
      handleIndicatorStyle={s.indicator}
    >
      <BottomSheetFlatList
        data={data}
        keyExtractor={(item: PlaceProps) => item.id}
        renderItem={({ item }: { item: PlaceProps }) => (
          <Place
            data={item}
            onPress={() =>
              router.navigate({
                pathname: '/market/[id]',
                params: { id: item.id },
              })
            }
          />
        )}
        contentContainerStyle={s.content}
        ListHeaderComponent={() => (
          <Text style={s.title}>Explore locais perto de você</Text>
        )}
        showsVerticalScrollIndicator={false}
      />
    </BottomSheet>
  );
}
