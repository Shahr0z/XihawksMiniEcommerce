import NetInfo from '@react-native-community/netinfo';

export const networkService = {
    async isConnected(): Promise<boolean> {
        const state = await NetInfo.fetch();
        return state.isConnected ?? false;
    },

    subscribe(callback: (isConnected: boolean) => void): () => void {
        return NetInfo.addEventListener(state => {
            callback(state.isConnected ?? false);
        });
    },
};

