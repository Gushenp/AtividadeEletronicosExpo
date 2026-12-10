
import { Image, ImageSourcePropType, StyleSheet, View } from 'react-native';

type ImageProps ={
    endereco: ImageSourcePropType;
};

export default function Img({endereco}:ImageProps ){
    return (
        <View>
            <Image
                style={styles.logo}
                source={endereco}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    logo: {
        width: 150,
        height: 150,
        alignSelf: 'center',
    }
});