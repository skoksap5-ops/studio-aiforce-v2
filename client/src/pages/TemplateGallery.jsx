export default function TemplateGallery() {
  return (
    <div style={{ padding: '20px' }}>
      <h1 style={{ marginBottom: '20px' }}>Template Gallery</h1>
      <div style={{ display: 'grid', gap: '20px' }}>
        <div className="card">
          <h3>E-commerce Template</h3>
          <p>Savršen za online prodavnice</p>
        </div>
        <div className="card">
          <h3>Portfolio Template</h3>
          <p>Prikažite svoj rad</p>
        </div>
      </div>
    </div>
  );
}
