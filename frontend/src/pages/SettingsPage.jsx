import Title from "../components/common/Title";
import Settings from "../components/settings/Settings";

const SettingsPage = () => {
  return (
    <div className="p-5 lg:p-0 pb-8">
      <Title section_title="Settings" />
      <Settings />
    </div>
  );
};

export default SettingsPage;
