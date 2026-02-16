import AppLayout from '@/Layouts/AppLayout';
import { BrideMenu } from '@/Config/Menus';

export default function BrideLayout({ children }) {
    const menuItems = BrideMenu;

    return (
        <AppLayout theme="purple" menuItems={menuItems}>
            {children}
        </AppLayout>
    );
}
