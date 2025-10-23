import { useState } from 'react'
import { TrendingUp, TrendingDown, PieChart, BarChart3, Target, DollarSign, Calendar, Info } from 'lucide-react'
import './App.css'

interface MetricCardProps {
  title: string
  value: string
  subtitle?: string
  trend?: number
  icon: React.ReactNode
  color: string
}

function MetricCard({ title, value, subtitle, trend, icon, color }: MetricCardProps) {
  return (
    <div className="metric-card">
      <div className="metric-header">
        <span className="metric-title">{title}</span>
        <div className={`metric-icon ${color}`}>{icon}</div>
      </div>
      <div className="metric-value">{value}</div>
      {subtitle && <div className="metric-subtitle">{subtitle}</div>}
      {trend !== undefined && (
        <div className={`metric-trend ${trend >= 0 ? 'positive' : 'negative'}`}>
          {trend >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
          <span>{trend >= 0 ? '+' : ''}{trend.toFixed(2)}%</span>
        </div>
      )}
    </div>
  )
}

interface TabButtonProps {
  active: boolean
  onClick: () => void
  icon: React.ReactNode
  label: string
  badge?: string
}

function TabButton({ active, onClick, icon, label, badge }: TabButtonProps) {
  return (
    <button 
      className={`tab-button ${active ? 'active' : ''}`}
      onClick={onClick}
    >
      {icon}
      <span>{label}</span>
      {badge && <span className="badge">{badge}</span>}
    </button>
  )
}

function App() {
  const [activeTab, setActiveTab] = useState('visao-geral')

  // Dados atualizados - Outubro 2025
  const portfolioData = {
    patrimonioTotal: 178221.61,
    patrimonioXP: 171078.99,
    patrimonioCrypto: 7142.62,
    performanceOutubro: -2.18,
    performance2025: 22.10,
    performance12m: 22.07,
    aporteMensal: 7000,
    aporteAluguel: 1200,
    idadeAtual: 32,
    idadeLiberdade: 43,
    anosLiberdade: 11,
    metaAnual: 20.0
  }

  // Reorganização final das categorias:
  // Criptoativos: HASH11 + ETHE11 + Coinbase = 42143.53 + 7142.62 = 49286.15 (27.6%)
  // Ativos Internacionais (Proteção): GOLD11 + SIVR39 = 20122.60 (11.3%)
  // Ações Exterior: INBR32 + NASD11 = 16977.00 (9.5%)
  // Ações BR: PSSA3 + BBSE3 + SAPR11 + MGLU3 + SOJA3 + BHIA3 + CVCB3 + GOLL54 = 23340.36 (13.1%)
  
  const alocacao = {
    criptoativos: { valor: 49286.15, percentual: 27.6 },  // ETF Crypto + Coinbase
    fiis: { valor: 32039.90, percentual: 18.0 },
    acoesBR: { valor: 23340.36, percentual: 13.1 },
    ativosInter: { valor: 20122.60, percentual: 11.3 },  // Ouro + Prata
    acoesExterior: { valor: 16977.00, percentual: 9.5 },
    tesouro: { valor: 15223.52, percentual: 8.5 },
    rendaFixa: { valor: 13521.09, percentual: 7.6 },
    fundos: { valor: 4874.98, percentual: 2.7 }
  }

  const principaisPosicoes = [
    { ticker: 'HASH11', valor: 32777.53, tipo: 'ETF Crypto', rentabilidade: -8.85 },
    { ticker: 'GOLD11', valor: 18472.00, tipo: 'Metais (Ouro)', rentabilidade: 10.90 },
    { ticker: 'BTHF11', valor: 17806.80, tipo: 'FII', rentabilidade: -16.30 },
    { ticker: 'INBR32', valor: 15090.00, tipo: 'Ação Inter (BDR)', rentabilidade: 0.56 },
    { ticker: 'CPTS11', valor: 12339.10, tipo: 'FII', rentabilidade: -5.30 },
    { ticker: 'PSSA3', valor: 9406.00, tipo: 'Ação BR', rentabilidade: -4.68 },
    { ticker: 'ETHE11', valor: 9366.00, tipo: 'ETF Crypto', rentabilidade: -12.96 },
    { ticker: 'BBSE3', valor: 6382.00, tipo: 'Ação BR', rentabilidade: -1.74 },
    { ticker: 'SAPR11', valor: 3585.00, tipo: 'Ação BR', rentabilidade: -0.43 },
    { ticker: 'MGLU3', valor: 1998.04, tipo: 'Ação BR', rentabilidade: -8.09 },
    { ticker: 'NASD11', valor: 1887.00, tipo: 'ETF Inter (Nasdaq)', rentabilidade: -1.37 },
    { ticker: 'SIVR39', valor: 1650.60, tipo: 'Metais (Prata)', rentabilidade: 0.00 }
  ]

  const cryptoPosicoes = [
    { nome: 'Solana (SOL)', valor: 2052.85, quantidade: '2,05 SOL' },
    { nome: 'Bitcoin (BTC)', valor: 1922.09, quantidade: '0,003291 BTC' },
    { nome: 'XRP', valor: 1741.47, quantidade: '133,63 XRP' },
    { nome: 'Chainlink (LINK)', valor: 1221.02, quantidade: '12,91 LINK' },
    { nome: 'NEAR Protocol', valor: 204.76, quantidade: '17,15 NEAR' }
  ]

  const renderVisaoGeral = () => (
    <div className="tab-content">
      <div className="metrics-grid">
        <MetricCard
          title="Patrimônio Líquido"
          value={`R$ ${portfolioData.patrimonioTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`}
          subtitle={`Investido: R$ ${portfolioData.patrimonioXP.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`}
          icon={<DollarSign size={24} />}
          color="green"
        />
        <MetricCard
          title="Performance 2025"
          value={`+${portfolioData.performance2025}%`}
          subtitle={`Outubro: ${portfolioData.performanceOutubro}%`}
          trend={portfolioData.performance2025}
          icon={<TrendingUp size={24} />}
          color="blue"
        />
        <MetricCard
          title="Liberdade Financeira"
          value={`${portfolioData.anosLiberdade} anos`}
          subtitle={`Aos ${portfolioData.idadeLiberdade} anos de idade`}
          icon={<Target size={24} />}
          color="purple"
        />
        <MetricCard
          title="Aportes Mensais"
          value={`R$ ${portfolioData.aporteMensal.toLocaleString('pt-BR')},00`}
          subtitle={`+ R$ ${portfolioData.aporteAluguel.toLocaleString('pt-BR')},00 aluguel`}
          icon={<Calendar size={24} />}
          color="orange"
        />
      </div>

      <div className="content-grid">
        <div className="card">
          <h3><PieChart size={20} /> Composição Patrimonial</h3>
          <div className="composition-list">
            <div className="composition-item">
              <span className="composition-label">
                <span className="dot green"></span>
                Investimentos
              </span>
              <span className="composition-value">R$ {portfolioData.patrimonioXP.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="composition-item">
              <span className="composition-label">
                <span className="dot blue"></span>
                Imóvel
              </span>
              <span className="composition-value">R$ 350.000,00</span>
            </div>
            <div className="composition-item">
              <span className="composition-label">
                <span className="dot purple"></span>
                Veículo
              </span>
              <span className="composition-value">R$ 140.000,00</span>
            </div>
            <div className="composition-item">
              <span className="composition-label">
                <span className="dot orange"></span>
                FGTS
              </span>
              <span className="composition-value">R$ 50.000,00</span>
            </div>
            <div className="composition-item negative">
              <span className="composition-label">
                <span className="dot red"></span>
                Dívidas
              </span>
              <span className="composition-value">-R$ 120.000,00</span>
            </div>
          </div>
        </div>

        <div className="card">
          <h3><BarChart3 size={20} /> Análise Quantitativa</h3>
          <img 
            src="/portfolio-hiroshi/images/composicao_patrimonial.png" 
            alt="Composição Patrimonial" 
            className="chart-image"
          />
        </div>
      </div>

      <div className="card full-width">
        <h3><Info size={20} /> Resumo Executivo</h3>
        <div className="executive-summary">
          <p>
            Aos {portfolioData.idadeAtual} anos, você possui uma situação patrimonial sólida com patrimônio líquido total de <strong>R$ {portfolioData.patrimonioTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</strong>, demonstrando disciplina financeira e visão de longo prazo. Sua capacidade de aporte de <strong>R$ {portfolioData.aporteMensal.toLocaleString('pt-BR')},00 mensais</strong> combinada com renda passiva do imóvel alugado cria condições ideais para atingir a liberdade financeira.
          </p>
          <p>
            A performance acumulada em 2025 de <strong>+{portfolioData.performance2025}%</strong> supera os principais benchmarks do mercado. A carteira apresenta uma alocação estratégica com <strong>{alocacao.criptoativos.percentual}%</strong> em criptoativos, {alocacao.ativosInter.percentual}% em ativos internacionais de proteção (metais preciosos), {alocacao.acoesBR.percentual}% em ações brasileiras e {alocacao.acoesExterior.percentual}% em ações do exterior, demonstrando diversificação adequada entre classes de ativos.
          </p>
        </div>
      </div>
    </div>
  )

  const renderAlocacao = () => (
    <div className="tab-content">
      <div className="content-grid">
        <div className="card">
          <h3>Alocação Atual</h3>
          <p className="card-subtitle">Distribuição corrigida por classe de ativo</p>
          <div className="allocation-list">
            {Object.entries(alocacao).map(([key, data]) => (
              <div key={key} className="allocation-item">
                <div className="allocation-header">
                  <span className="allocation-label">
                    {key === 'criptoativos' ? 'Criptoativos' : 
                     key === 'fiis' ? 'FIIs' : 
                     key === 'acoesBR' ? 'Ações BR' : 
                     key === 'ativosInter' ? 'Ativos Internacionais (Proteção)' : 
                     key === 'acoesExterior' ? 'Ações Exterior' : 
                     key === 'tesouro' ? 'Tesouro Direto' : 
                     key === 'rendaFixa' ? 'Renda Fixa' : 
                     'Fundos'}
                  </span>
                  <span className="allocation-percentage">{data.percentual}%</span>
                </div>
                <div className="allocation-bar">
                  <div 
                    className={`allocation-fill ${key}`} 
                    style={{ width: `${data.percentual}%` }}
                  ></div>
                </div>
                <span className="allocation-value">R$ {data.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3>Alocação Alvo (20% a.a.)</h3>
          <p className="card-subtitle">Distribuição recomendada para atingir meta</p>
          <div className="allocation-list">
            <div className="allocation-item">
              <div className="allocation-header">
                <span className="allocation-label">Ações Growth Brasil</span>
                <span className="allocation-percentage">20%</span>
              </div>
              <div className="allocation-bar">
                <div className="allocation-fill target" style={{ width: '20%' }}></div>
              </div>
            </div>
            <div className="allocation-item">
              <div className="allocation-header">
                <span className="allocation-label">Criptomoedas</span>
                <span className="allocation-percentage">25%</span>
              </div>
              <div className="allocation-bar">
                <div className="allocation-fill target" style={{ width: '25%' }}></div>
              </div>
            </div>
            <div className="allocation-item">
              <div className="allocation-header">
                <span className="allocation-label">Ações Value Brasil</span>
                <span className="allocation-percentage">15%</span>
              </div>
              <div className="allocation-bar">
                <div className="allocation-fill target" style={{ width: '15%' }}></div>
              </div>
            </div>
            <div className="allocation-item">
              <div className="allocation-header">
                <span className="allocation-label">Ações Internacionais</span>
                <span className="allocation-percentage">15%</span>
              </div>
              <div className="allocation-bar">
                <div className="allocation-fill target" style={{ width: '15%' }}></div>
              </div>
            </div>
            <div className="allocation-item">
              <div className="allocation-header">
                <span className="allocation-label">FIIs</span>
                <span className="allocation-percentage">10%</span>
              </div>
              <div className="allocation-bar">
                <div className="allocation-fill target" style={{ width: '10%' }}></div>
              </div>
            </div>
            <div className="allocation-item">
              <div className="allocation-header">
                <span className="allocation-label">Renda Fixa</span>
                <span className="allocation-percentage">10%</span>
              </div>
              <div className="allocation-bar">
                <div className="allocation-fill target" style={{ width: '10%' }}></div>
              </div>
            </div>
            <div className="allocation-item">
              <div className="allocation-header">
                <span className="allocation-label">Reserva</span>
                <span className="allocation-percentage">5%</span>
              </div>
              <div className="allocation-bar">
                <div className="allocation-fill target" style={{ width: '5%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card full-width">
        <h3>Análise de Alocação Corrigida</h3>
        <img 
          src="/portfolio-hiroshi/images/alocacao_alvo.png" 
          alt="Alocação Atual vs Alvo" 
          className="chart-image-large"
        />
      </div>
    </div>
  )

  const renderAtivos = () => (
    <div className="tab-content">
      <div className="card full-width">
        <h3>Principais Posições</h3>
        <p className="card-subtitle">Top ativos por valor investido</p>
        <div className="assets-table">
          <div className="assets-header">
            <span>Ticker</span>
            <span>Tipo</span>
            <span>Valor</span>
            <span>Rent. Out/25</span>
          </div>
          {principaisPosicoes.map((ativo) => (
            <div key={ativo.ticker} className="assets-row">
              <span className="asset-ticker">{ativo.ticker}</span>
              <span className="asset-type">{ativo.tipo}</span>
              <span className="asset-value">R$ {ativo.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
              <span className={`asset-return ${ativo.rentabilidade >= 0 ? 'positive' : 'negative'}`}>
                {ativo.rentabilidade >= 0 ? '+' : ''}{ativo.rentabilidade.toFixed(2)}%
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="card full-width">
        <h3>Posições em Criptomoedas (Coinbase)</h3>
        <p className="card-subtitle">Total: R$ {portfolioData.patrimonioCrypto.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
        <div className="crypto-grid">
          {cryptoPosicoes.map((crypto) => (
            <div key={crypto.nome} className="crypto-card">
              <div className="crypto-name">{crypto.nome}</div>
              <div className="crypto-value">R$ {crypto.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
              <div className="crypto-quantity">{crypto.quantidade}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="card full-width">
        <h3>Principais Posições - Visualização</h3>
        <img 
          src="/portfolio-hiroshi/images/principais_posicoes.png" 
          alt="Principais Posições" 
          className="chart-image-large"
        />
      </div>
    </div>
  )

  const renderEstrategia = () => (
    <div className="tab-content">
      <div className="card full-width">
        <h3>Recomendações Estratégicas - Outubro 2025</h3>
        <div className="strategy-content">
          <div className="strategy-section">
            <h4>🎯 Recomendações Imediatas</h4>
            <ol>
              <li>
                <strong>Redução da Exposição em Ações:</strong> Vender gradualmente posições com maior risco (MGLU3, BHIA3) para reduzir alocação de 57,6% para 30-35%.
              </li>
              <li>
                <strong>Aumento da Exposição em Criptomoedas:</strong> Realizar aportes graduais em Bitcoin, Ethereum, Solana e Chainlink para reconstruir posição estratégica de 4% para 25%.
              </li>
              <li>
                <strong>Diversificação Internacional:</strong> Investir em ETFs de índices internacionais (S&P 500, Nasdaq) para atingir 10-15% em ativos dolarizados.
              </li>
            </ol>
          </div>

          <div className="strategy-section">
            <h4>📊 Análise de Risco</h4>
            <ul>
              <li><strong>Volatilidade 12 meses:</strong> 15,14%</li>
              <li><strong>Meses positivos:</strong> 8 de 12</li>
              <li><strong>Maior ganho mensal:</strong> +8,41% (Abril 2025)</li>
              <li><strong>Maior perda mensal:</strong> -4,87% (Fevereiro 2025)</li>
            </ul>
          </div>

          <div className="strategy-section">
            <h4>🚀 Estratégia de Longo Prazo</h4>
            <p>
              O foco permanece na construção de um portfólio resiliente com alto potencial de crescimento, visando a <strong>liberdade financeira aos 44 anos</strong>. A disciplina nos aportes mensais de <strong>R$ 7.000,00</strong> é fundamental para acelerar a composição de juros e atingir esse objetivo.
            </p>
            <p>
              Com os ajustes propostos, a meta de <strong>20% ao ano</strong> é viável, permitindo atingir a independência financeira em {portfolioData.anosLiberdade} anos.
            </p>
          </div>
        </div>
      </div>

      <div className="content-grid">
        <div className="card">
          <h3>Performance Mensal 2025</h3>
          <img 
            src="/portfolio-hiroshi/images/performance_mensal.png" 
            alt="Performance Mensal" 
            className="chart-image"
          />
        </div>
        <div className="card">
          <h3>Evolução Patrimonial</h3>
          <img 
            src="/portfolio-hiroshi/images/evolucao_patrimonial.png" 
            alt="Evolução Patrimonial" 
            className="chart-image"
          />
        </div>
      </div>
    </div>
  )

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="header-title">
            <h1>Portfolio de Investimentos</h1>
            <p>Hiroshi M. Xiong • Análise CFA • Outubro 2025</p>
          </div>
          <div className="header-badges">
            <span className="badge-success">Meta: {portfolioData.metaAnual}% a.a.</span>
            <span className="badge-info">Liberdade: {portfolioData.idadeLiberdade} anos</span>
          </div>
        </div>
      </header>

      <nav className="tabs">
        <TabButton
          active={activeTab === 'visao-geral'}
          onClick={() => setActiveTab('visao-geral')}
          icon={<PieChart size={18} />}
          label="Visão Geral"
          badge="1"
        />
        <TabButton
          active={activeTab === 'alocacao'}
          onClick={() => setActiveTab('alocacao')}
          icon={<BarChart3 size={18} />}
          label="Alocação"
          badge="2"
        />
        <TabButton
          active={activeTab === 'ativos'}
          onClick={() => setActiveTab('ativos')}
          icon={<DollarSign size={18} />}
          label="Ativos"
          badge="3"
        />
        <TabButton
          active={activeTab === 'estrategia'}
          onClick={() => setActiveTab('estrategia')}
          icon={<Target size={18} />}
          label="Estratégia"
          badge="5"
        />
      </nav>

      <main className="main">
        {activeTab === 'visao-geral' && renderVisaoGeral()}
        {activeTab === 'alocacao' && renderAlocacao()}
        {activeTab === 'ativos' && renderAtivos()}
        {activeTab === 'estrategia' && renderEstrategia()}
      </main>

      <footer className="footer">
        <p>Elaborado por Manus AI - Gerente de Investimentos CFA</p>
        <p>Próxima Revisão: 21 de novembro de 2025</p>
      </footer>
    </div>
  )
}

export default App

