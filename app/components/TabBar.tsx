import { View, Platform, StyleSheet} from 'react-native';
import { useLinkBuilder, useTheme } from '@react-navigation/native';
import { Text, PlatformPressable } from '@react-navigation/elements';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {BottomTabBarProps} from '@react-navigation/bottom-tabs'
import {Feather} from '@expo/vector-icons'

export function MyTabBar({ state, descriptors, navigation } : BottomTabBarProps) {
  const { colors } = useTheme();
  const { buildHref } = useLinkBuilder();
  const icons = {
    Photofeature: (props: any) => <Feather name='home' color='#222' size={24} {...props}/>,
    Statistik: (props: any) => <Feather name='info' color='#222' size={24} {...props}/>,
    Subscription: (props: any) => <Feather name='user' color='#222' size={24} {...props}/>,
  }

  return (
    <View style={styles.tabBar}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
              ? options.title
              : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
            data: {
              behavior: {
                scrollToTop:
                  isFocused &&
                  options.tabBarRepeatedPressBehavior?.scrollToTop !== false,
                popToTop:
                  isFocused &&
                  options.tabBarRepeatedPressBehavior?.popToTop !== false,
              },
            },
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        return (
          <PlatformPressable
            key={route.key}
            href={buildHref(route.name, route.params)}
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarButtonTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            style={styles.tabBarItem}
          >
            {icons[route.name]({
              color: isFocused ? colors.primary : colors.text
            })}
            <Text style={{ color: isFocused ? colors.primary : colors.text }}>
              {label}
            </Text>
          </PlatformPressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar:{
    position: 'absolute',
    bottom: 50,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 80,
    borderRadius:15,
    shadowColor: '#0000FF',
    shadowOpacity:0.2,
    shadowRadius:10,
    shadowOffset: {width:0, height:10},
    elevation:10
  },
  tabBarItem:{
    flex:1,
    justifyContent: 'center',
    alignItems: 'center'
  }
})
