// Exemplo com o api-client gerado. Apague junto com o módulo notes quando não precisar.
import { useNotesList } from '@repo/api-client';
import { formatDateTime } from '@repo/utils-br';
import { Button, Card, Text } from '@repo/ui-native';
import { useRouter } from 'expo-router';
import { FlatList, View } from 'react-native';
import { authClient } from '@/lib/auth-client';

export default function NotesScreen() {
  const router = useRouter();
  const notes = useNotesList({ page: 1, pageSize: 20 });

  return (
    <View className="flex-1 bg-background">
      <FlatList
        contentContainerClassName="p-4 gap-3"
        data={notes.data?.data ?? []}
        keyExtractor={(note) => note.id}
        refreshing={notes.isFetching}
        onRefresh={() => void notes.refetch()}
        ListEmptyComponent={
          <Text className="text-muted-foreground">
            {notes.isLoading ? 'Carregando…' : 'Nenhuma anotação ainda.'}
          </Text>
        }
        renderItem={({ item }) => (
          <Card>
            <Text className="font-semibold">{item.title}</Text>
            <Text className="text-xs text-muted-foreground">{formatDateTime(item.createdAt)}</Text>
            {item.content ? <Text className="text-sm">{item.content}</Text> : null}
          </Card>
        )}
        ListFooterComponent={
          <Button
            title="Sair"
            variant="outline"
            onPress={() => {
              void authClient.signOut().then(() => router.replace('/entrar'));
            }}
          />
        }
      />
    </View>
  );
}
