import { useState } from 'react';
import { IItem } from './index';

export function Keys(props: { initialData: IItem[]; sorting: 'ASC' | 'DESC' }) {
    const [items, setItems] = useState<IItem[]>(props.initialData);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [draft, setDraft] = useState('');

    const sortedItems = [...items].sort((a, b) =>
        props.sorting === 'ASC' ? a.id - b.id : b.id - a.id,
    );

    const startEditing = (item: IItem) => {
        setEditingId(item.id);
        setDraft(item.name);
    };

    const save = () => {
        if (editingId === null) {
            return;
        }
        setItems((prev) =>
            prev.map((item) =>
                item.id === editingId ? { ...item, name: draft } : item,
            ),
        );
        setEditingId(null);
    };

    const cancel = () => {
        setEditingId(null);
    };

    return (
        <div>
            {sortedItems.map((item) =>
                editingId === item.id ? (
                    <input
                        key={item.id}
                        autoFocus
                        value={draft}
                        onChange={(event) => setDraft(event.target.value)}
                        onKeyDown={(event) => {
                            if (event.key === 'Enter') {
                                save();
                            }
                            if (event.key === 'Escape') {
                                cancel();
                            }
                        }}
                    />
                ) : (
                    <div key={item.id} onClick={() => startEditing(item)}>
                        {item.name}
                    </div>
                ),
            )}
        </div>
    );
}
