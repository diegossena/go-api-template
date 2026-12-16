-- ============================================================================
-- ISO 20022 Ntry (Account Entry - camt.053 / camt.054)
-- Representa o lançamento consolidado, fatura ou título principal interno
-- ============================================================================
CREATE TABLE `ntry` (
  -- Identificador único interno do lançamento (Entry)
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,

  -- Entidade principal vinculada ao lançamento consolidado (quando aplicável)
  `party_id` BIGINT UNSIGNED NULL,

  -- ISO 20022 CtgyPurp/Cd (Category Purpose / Code - ExternalCategoryPurpose1Code)
  -- Código oficial de 4 letras para uso comum de empresa privada.
  -- BONU (Bonus): bônus, premiação ou gratificação.
  -- CASH (Cash Management Transfer): movimentação de gestão de caixa.
  -- CCRD (Credit Card Payment): pagamento de fatura ou compra no cartão de crédito.
  -- CORT (Trade Settlement Payment): pagamento de liquidação comercial ou operacional.
  -- DCRD (Debit Card Payment): pagamento com cartão de débito.
  -- EPAY (E-Payment): pagamento eletrônico.
  -- FCOL (Fee Collection): cobrança de tarifas ou taxas.
  -- GOVT (Government Payment): pagamento a órgãos ou entidades governamentais.
  -- INTE (Interest): cobrança ou pagamento de juros.
  -- LOAN (Loan): empréstimo ou financiamento.
  -- MP2B (Mobile P2B): pagamento móvel para empresa.
  -- OTHR (Other): outra finalidade não especificada.
  -- RRCT (Reimbursement Receivable): reembolso a receber.
  -- RVPM (Reimbursement Paid): reembolso pago.
  -- SALA (Salary): salário, pró-labore ou folha de pagamento.
  -- SUPP (Supplier Payment): pagamento a fornecedor.
  -- TAXS (Tax Payment): pagamento de impostos ou tributos.
  -- TRAD (Trade): operação comercial ou compra e venda de mercadorias e serviços.
  -- TREA (Treasury Payment): movimentação de tesouraria.
  -- VATX (Value Added Tax Payment): pagamento de imposto sobre valor agregado (IVA).
  -- WHLD (Withholding): retenção de tributos na fonte.
  -- CIPC (Commercial Invoice Payment): pagamento de fatura comercial ou duplicata.
  -- CPAY (Card Payment): pagamento com cartão.
  `ctgy_purp_cd` CHAR(4) NULL,

  -- ISO 20022 CdtDbtInd (CreditDebitIndicator)
  -- CRDT (Credit): entrada de recurso / título a receber.
  -- DBIT (Debit): saída de recurso / título a pagar.
  `cdt_dbt_ind` ENUM('CRDT', 'DBIT') NOT NULL,

  -- ISO 20022 EntryStatus (Sts/Cd)
  -- PDNG (Pending): lançamento/fatura em aberto aguardando liquidação total.
  -- ACSC (AcceptedSettlementCompleted): lançamento/fatura integralmente liquidado.
  -- CANC (Cancelled): lançamento/fatura cancelado.
  `ntry_sts` ENUM('PDNG', 'ACSC', 'CANC') NOT NULL DEFAULT 'PDNG',

  -- ISO 20022 RvslInd (ReversalIndicator)
  -- FALSE: lançamento original normal.
  -- TRUE: lançamento de estorno/reversão.
  `rvsl_ind` BOOLEAN NOT NULL DEFAULT FALSE,

  -- ISO 20022 Amt (Amount)
  -- Valor total consolidado do lançamento/fatura
  `amt` DECIMAL(19, 4) UNSIGNED NOT NULL,

  -- ISO 20022 AddtlNtryInf (AdditionalEntryInformation)
  -- Descrição consolidada do lançamento ou fatura.
  `addtl_ntry_inf` VARCHAR(255) NOT NULL,

  -- ISO 20022 RltdDt / IssDt (IssueDate)
  -- Data de emissão ou competência do lançamento/fatura.
  `iss_dt` DATE NOT NULL DEFAULT (CURRENT_DATE),

  -- ISO 20022 DueDt (DueDate)
  -- Data de vencimento prevista para liquidação integral do lançamento.
  `due_dt` DATE NOT NULL,

  -- ISO 20022 BookgDt (BookingDate)
  -- Data/hora efetiva em que o lançamento foi contabilizado/quitado integralmente.
  `bookg_dt` TIMESTAMP NULL DEFAULT NULL,

  -- Timestamps de auditoria do registro (armazenados em UTC)
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  PRIMARY KEY (`id`),

  CONSTRAINT `ntry_party_id_foreign`
    FOREIGN KEY (`party_id`) REFERENCES `party` (`id`),

  INDEX `ntry_party_id_index` (`party_id`),
  INDEX `ntry_cdt_dbt_ind_ntry_sts_due_dt_index` (`cdt_dbt_ind`, `ntry_sts`, `due_dt`),
  INDEX `ntry_ctgy_purp_cd_index` (`ctgy_purp_cd`),
  INDEX `ntry_bookg_dt_index` (`bookg_dt`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
