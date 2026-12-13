import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { OnePostScreen } from '../screens/OnePostScreen';
import { PostRecordScreen } from '../screens/PostRecordScreen';
import { PostsListScreen } from '../screens/PostsListScreen';
import { SurveyPageScreen } from '../screens/SurveyPageScreen';
import { postInk } from '../theme/postInk';

export type PostStackParamList = {
  SurveyPage: undefined;
  PostsList: undefined;
  OnePost: { postId: string };
  PostRecord: undefined;
};

const Stack = createNativeStackNavigator<PostStackParamList>();

const postTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: postInk.field,
    card: postInk.field,
    primary: postInk.gold,
    text: postInk.mark,
    border: postInk.gold,
    notification: postInk.gold,
  },
};

export function PostNavigator() {
  return (
    <NavigationContainer theme={postTheme}>
      <Stack.Navigator
        initialRouteName="SurveyPage"
        screenOptions={{
          headerStyle: { backgroundColor: postInk.field },
          headerTintColor: postInk.mark,
          headerTitleStyle: { fontWeight: '700' },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: postInk.field },
        }}
      >
        <Stack.Screen
          name="SurveyPage"
          component={SurveyPageScreen}
          options={{ title: 'POS4D post book' }}
        />
        <Stack.Screen name="PostsList" component={PostsListScreen} options={{ title: 'Posts' }} />
        <Stack.Screen name="OnePost" component={OnePostScreen} options={{ title: 'Post and line' }} />
        <Stack.Screen name="PostRecord" component={PostRecordScreen} options={{ title: 'Post record' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
