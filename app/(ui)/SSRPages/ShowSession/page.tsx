import {auth} from "@/auth";

export default async function page() {
    const session = await auth();

    return (
    <div className="bg-gray-100 mx-8 lg:mx-0 flex justify-center items-center h-screen">
        <div className="w-full lg:max-w-2xl mx-auto bg-gray-900 px-4 rounded-md shadow-lg relative">
        <div className="flex justify-between items-center px-4 py-4 rounded-t-lg">
            <span className="text-xs font-semibold text-gray-400">html</span>
            <button
            id="copyButton"
            className="text-xs font-semibold text-gray-400 btn-copy hover:text-gray-200"
            data-clipboard-target="#codeBlock"
            >
            📋 Copy code
            </button>
        </div>
        <pre className="text-sm text-white overflow-x-auto">
            <code id="codeBlock" className="block">
            {JSON.stringify(session)}
            </code>
        </pre>
        </div>
    </div>
    );
}
