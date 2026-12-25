import { useEffect, useState } from 'react';
import { subscribe, unsubscribe } from './resources/API';

export function Effects(props: { sourceId: string }) {
    const { sourceId } = props;
    const [message, setMessage] = useState<string | number>(-1);

    useEffect(() => {
        setMessage(-1);

        const handleMessage = (newMessage: string | number) => {
            setMessage(newMessage);
        };

        subscribe(sourceId, handleMessage);

        return () => {
            unsubscribe(sourceId, handleMessage);
        };
    }, [sourceId]);

    return (
        <div>
            {sourceId}: {message}
        </div>
    );
}
