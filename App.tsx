import { StyleSheet, View } from 'react-native'
import React from 'react'
import { RootNavigator } from './src/navigation/RootNavigator'
import { Provider } from 'react-redux'
import { store } from './src/store'

const App: React.FC = () => {
    return (
        <View style={{ flex: 1 }}>
            <Provider store={store}>
                <RootNavigator />
            </Provider>
        </View>
    )
}

export default App
