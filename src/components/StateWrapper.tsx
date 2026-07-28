interface StateWrapperProps {
    type: string;
    message?: string | null
}


export default function StateWrapper({ type, message }: StateWrapperProps) {
    if (type === 'loading') return (
        <div className="state-wrapper">
            <div className="state-wrapper__spinner" />
            <span>Loading...</span>
        </div>
    );
    if (type === 'error') return (
        <div className="state-wrapper">
            <span>{message || 'Something went wrong.'}</span>
        </div>
    );
    return (
        <div className="state-wrapper">
            <span>No data available.</span>
        </div>
    );
}