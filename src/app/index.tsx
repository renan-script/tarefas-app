import React, { useState } from 'react';
import { 
     View,
     Text,
     StyleSheet,
     TouchableOpacity,
     TextInput,
     Touchable,
     FlatList
} from 'react-native';

import { FontAwesome } from '@expo/vector-icons';

import Tarefa from '@/components/Tarefa';

interface TarefaItem {
    key: any;
    item: string;
}

export default function Index(){

    const [tarefa, setTarefa] = useState('');

    const [list, setList] = useState<TarefaItem[]>([]);

    function handleAdd() {
        if(tarefa === ''){
            return;
        }

        let dados = {
            key: Date.now(),
            item: tarefa
        }

        setList(oldArray => [dados, ...oldArray]);

        setTarefa('');

    }

    function handleDelete(item: string){
        console.log(item);
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Tarefas</Text>

            <View style={styles.containerInput}>
                <TextInput
                    placeholder='Digite sua tarefa...'
                    style={styles.input}
                    value={tarefa}
                    onChangeText={ (text) => setTarefa(text) }
                />

                <TouchableOpacity style={styles.buttonAdd} onPress={handleAdd}>
                    <FontAwesome name="plus" size={20} color="#FFF" />
                </TouchableOpacity>
            </View>

            <FlatList 
                data={list}
                // Convertendo o number do Date.now() para string
                keyExtractor={(item) => String(item.key)} 
                
                // O TypeScript agora sabe que 'item' é do tipo TarefaItem
                renderItem={({ item }) => <Tarefa data={item} deleteItem={ () => handleDelete(item.item) } />} 
                
                style={styles.list}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#22272e",
        paddingTop: 28,
    },
    title: {
        fontWeight: 'bold',
        fontSize: 24,
        color: '#fff',
        marginTop: '5%',
        paddingStart: '5%',
        marginBottom: 12,
    },
    containerInput: {
        flexDirection: 'row',
        width: "100%",
        height: 44,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 22,
    },
    input: {
        width: '75%',
        backgroundColor: '#FBFBFB',
        height: 44,
        borderRadius: 4,
        paddingHorizontal: 8,
    },
    buttonAdd: {
        width: '15%',
        height: 44,
        backgroundColor: '#73f7ff',
        marginLeft: 8,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 4,
    },
    list: {
        flex: 1,
        backgroundColor: '#FFF',
        paddingStart: '4%',
        paddingEnd: '4%',

    }
})

