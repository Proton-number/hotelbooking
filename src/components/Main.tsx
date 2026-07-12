import Stay from "./Stay";
import { TabsContent } from "./ui/tabs";

export default function Main() {
  return (
    <div>
      <TabsContent value="your-stay">
        <Stay />
      </TabsContent>
      <TabsContent value="the-house">The house</TabsContent>
      <TabsContent value="around-town">Around Town</TabsContent>
      <TabsContent value="breakfast">Breakfast</TabsContent>
      <TabsContent value="messages">Messages</TabsContent>
    </div>
  );
}
