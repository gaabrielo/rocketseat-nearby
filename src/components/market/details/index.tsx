import { Text, View } from 'react-native';

import { Info } from '@/components/market/info';
import { IconMapPin, IconPhone, IconTicket } from '@tabler/icons-react-native';
import { s } from './styles';

export type PropsDetails = {
  name: string;
  description: string;
  address: string;
  phone: string;
  coupons: number;
  rules: {
    id: string;
    description: string;
  }[];
};

type Props = {
  data: PropsDetails;
};

export function Details({ data }: Props) {
  return (
    <View style={s.container}>
      <Text style={s.name}>{data.name}</Text>
      <Text style={s.description}>
        {data.description} Lorem ipsum dolor sit amet, consectetur adipiscing
        elit. Ut turpis ex, viverra vitae diam quis, molestie tristique felis.
        Donec feugiat porta est, sit amet accumsan nunc condimentum id.
        Suspendisse a nisl congue, facilisis dolor non, pulvinar erat. Fusce
        bibendum dignissim urna euismod eleifend. Suspendisse id ex at nunc
        convallis pharetra a ac leo. Curabitur fermentum risus quis neque
        suscipit, ac aliquam arcu facilisis. Nunc malesuada turpis dolor, in
        condimentum lacus auctor sed. Morbi sed enim in eros pharetra vehicula
        quis ut sem. Curabitur eget facilisis turpis. Integer lacinia, metus nec
        facilisis iaculis, erat ex accumsan sapien, et ornare nibh augue laoreet
        ligula. Quisque tellus mauris, semper at neque a, accumsan accumsan
        nibh. Nam venenatis tempus sem at interdum. Phasellus quis velit est.
        Sed sed finibus neque, sit amet condimentum velit. Donec sed feugiat
        diam, quis eleifend eros. Nulla efficitur quam in erat interdum, cursus
        sagittis magna condimentum. Morbi bibendum tellus at interdum semper.
        Fusce purus leo, malesuada nec porttitor vel, pretium ut odio. In hac
        habitasse platea dictumst. Vivamus molestie lorem eu laoreet dictum.
        Pellentesque purus est, feugiat sit amet velit at, suscipit dignissim
        ligula. In lobortis ex accumsan massa suscipit, lacinia imperdiet lectus
        aliquam. Ut efficitur maximus ante, dignissim convallis sapien blandit
        id. Orci varius natoque penatibus et magnis dis parturient montes,
        nascetur ridiculus mus. Vivamus vel ultrices est, ac varius turpis. Sed
        porta mattis eros, a consequat lectus. Duis blandit purus a mi venenatis
        viverra. In porttitor, diam dictum venenatis facilisis, lectus libero
        auctor quam, ac mattis elit sapien et neque. Sed dictum ligula ut
        consequat aliquam. Suspendisse blandit elit non lobortis imperdiet.
        Donec blandit finibus orci id posuere. Cras a turpis eros. Donec blandit
        ultricies mollis. Mauris accumsan posuere urna, et eleifend quam
        vulputate eget. Nulla venenatis tristique urna ac mollis. Mauris sit
        amet libero tempor, dignissim tellus in, rutrum nisi. Fusce suscipit
        nisi metus, in aliquam purus aliquam id.{' '}
      </Text>

      <View style={s.group}>
        <Text style={s.title}>Informações</Text>

        <Info
          icon={IconTicket}
          description={`${data.coupons} cupons disponíveis`}
        />
        <Info icon={IconMapPin} description={data.address} />
        <Info icon={IconPhone} description={data.phone} />
      </View>

      <View style={s.group}>
        <Text style={s.title}>Regulamento</Text>

        {data.rules.map((rule) => (
          <Text key={rule.id} style={s.rule}>
            {`\u2022 ${rule.description}`}
          </Text>
        ))}
      </View>
    </View>
  );
}
