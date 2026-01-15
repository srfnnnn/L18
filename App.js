import React,{useState, useEffect} from 'react';
import { FlatList, StatusBar, Text, TextInput, View, Image, StyleSheet} from 'react-native';

let originalData = [];


const App = () => {
    const [myData, setMyData] = useState([]);


    useEffect(() => {
        const myurl = "https://onlinephotoboothappwebservice.onrender.com/allpackages"
        fetch(myurl)
            .then((response) => {
                return response.json();
            })
            .then((myJson) => {
                setMyData(myJson);
                originalData=myJson;
            })
    }, [])

    const FilterData = (text) => {
        if(text !== ''){
            let myFilteredData = originalData.filter((item) =>
                item.package_name.toLowerCase().includes(text.toLowerCase())
            );
            setMyData(myFilteredData);

        }
        else {
            setMyData(originalData);
        }
    }



    const renderItem = ({item}) => {
        return (
            <View style={styles.card}>

                <View style={styles.topRow}>
                    <Image source={{uri: item.booth_pic}} style={styles.image}/>
                    <Text style={styles.price}>${item.price}/{item.duration_hours}hr</Text>
                </View>

                <View style={styles.topColumn}>
                    <Text style={styles.title}>{item.package_name}</Text>
                    <Text style={styles.desc}>{item.description}</Text>

                </View>

                <View style={styles.info}>
                    <Text>Backdrop type: {item.backdrop_type}</Text>
                    <Text>Props included: {item.props_included}</Text>
                </View>
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Photos type:</Text>
                    <Text>Softcopy: {item.softcopy_photos}</Text>
                    <Text>Printing: {item.print_photos}</Text>
                </View>
            </View>
        );
    };

    return (
        <View>
            <StatusBar/>
            <Text>Search:</Text>
            <TextInput style={styles.search} placeholder="Search packages..." onChangeText={(text)=>{FilterData(text)}}/>
            <Text style={styles.header}>PhotoBooth</Text>
            <FlatList data={myData} renderItem={renderItem} keyExtractor={(item, index) => index.toString()} contentContainerStyle={{ padding: 16, paddingTop: 25, paddingBottom: 200 }}/>
        </View>
    );
}


const styles = StyleSheet.create({
    search: {
        borderRadius: 10,
        borderWidth: 1.5,
        padding: 12,
        marginTop: 50,
        justifyContent: 'center',
        alignItems: 'center',
        display: 'flex',
    },

    header: {
        textAlign: 'center',
        fontSize: 25,
        fontWeight: 'bold',
        marginTop: 15,

    },

    topRow: {
        flexDirection: 'row',

    },

    topColumn: {
        flexDirection: 'column',
        marginBottom: 10,

    },

    card: {
        padding: 12,
        marginBottom: 15,
        borderWidth: 1,
        borderRadius: 12,
        backgroundColor: '#fff',
    },

    info: {
        flex: 1,
        justifyContent: 'center',
        marginLeft: 12,
        fontSize: 16,

    },

    image: {
        width: 200,
        height: 200,
        borderRadius: 8,
        marginLeft: 12,
        marginTop: 10,
    },

    cardName: {
        fontSize: 16,
        fontWeight: '600'
    },

    desc: {
        marginTop: 15,
        color: '#555',
        marginLeft: 12,
        fontSize: 16,
    },

    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginTop: 10,
        marginLeft: 12,
    },

    price:{
        fontSize: 20,
        fontWeight: 'bold',
        color: '#755850',
        marginTop: 90,
        marginLeft: 20,
    },

    section: {
        marginTop: 10,
        marginLeft: 12,
        fontSize: 16,
    },

    sectionTitle: {
        fontWeight: 'bold',
        marginBottom: 4,

    },
});

export default App;