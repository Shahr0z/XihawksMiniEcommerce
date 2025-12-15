import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProductListing from '../screen/ProductListingScreen/productListing';
import ProductDetailScreen from '../screen/ProducDetailScreen/productDetail';
import CartMangement from '../screen/CartManagement/CartMangement';
import CheckoutScreen from '../screen/CheckOutScreen/Checkout';

const Stack = createNativeStackNavigator();

export const RootNavigator: React.FC = () => {

    return (
        <NavigationContainer>

            <Stack.Navigator
                screenOptions={{
                    headerShown: false,
                }}
            >
                <Stack.Screen
                    name="ProductListing"
                    component={ProductListing} />

                <Stack.Screen
                    name="ProductDetail"
                    component={ProductDetailScreen} />

                <Stack.Screen
                    name="Cart"
                    component={CartMangement} />

                <Stack.Screen
                    name="Checkout"
                    component={CheckoutScreen} />

            </Stack.Navigator>
        </NavigationContainer>
    );
};